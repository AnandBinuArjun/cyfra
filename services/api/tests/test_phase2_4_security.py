import hashlib
import hmac
import json
import sys
import time
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, event
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

from app.config import Settings, get_settings
from app.db import Base, get_db
from app.main import app
from app.models_phase2 import (
    AcademyCertificate,
    Assessment,
    Control,
    Membership,
    Organisation,
    PartnerGrant,
    User,
)
from app.ssrf import resolve_and_validate_hostname
from tests.conftest import SyncAsAsyncSession

WORKER_DIR = Path(__file__).resolve().parents[2] / "worker"
if str(WORKER_DIR) not in sys.path:
    sys.path.insert(0, str(WORKER_DIR))
from worker import execute_restricted_scan_dry_run, inspect_quarantined_evidence  # noqa: E402


@pytest.fixture()
def shield_env(tmp_path: Path) -> tuple[TestClient, dict[str, str]]:
    sync_engine = create_engine(
        "sqlite:///:memory:",
        poolclass=StaticPool,
        connect_args={"check_same_thread": False},
    )

    @event.listens_for(sync_engine, "connect")
    def _fk(conn: object, _rec: object) -> None:
        cur = conn.cursor()  # type: ignore[attr-defined]
        cur.execute("PRAGMA foreign_keys=ON")
        cur.close()

    Base.metadata.create_all(sync_engine)
    sync_factory = sessionmaker(sync_engine, expire_on_commit=False, class_=Session)

    org_a_id = "org-a-1111"
    org_b_id = "org-b-2222"
    with sync_factory() as s:
        s.add_all(
            [
                Organisation(id=org_a_id, name="Tenant Alpha"),
                Organisation(id=org_b_id, name="Tenant Beta"),
                User(
                    id="u-viewer", oidc_subject="sub-viewer", email="v@a.in", display_name="Viewer"
                ),
                User(
                    id="u-editor", oidc_subject="sub-editor", email="e@a.in", display_name="Editor"
                ),
                User(id="u-admin", oidc_subject="sub-admin", email="a@a.in", display_name="Admin"),
                User(id="u-other", oidc_subject="sub-other", email="b@b.in", display_name="Beta"),
                Control(
                    id="ctrl-1",
                    framework="ISO27001",
                    version="2022",
                    reference="A.5.1",
                    title="Policies for information security",
                    licensed_summary="Original summary of security policy governance.",
                ),
                Control(
                    id="ctrl-2",
                    framework="DPDP",
                    version="2023",
                    reference="DPDP-1",
                    title="Notice and consent",
                    licensed_summary="Original summary of data principal notice.",
                ),
            ]
        )
        s.flush()
        s.add_all(
            [
                Membership(org_id=org_a_id, user_id="u-viewer", role="viewer"),
                Membership(org_id=org_a_id, user_id="u-editor", role="editor"),
                Membership(org_id=org_a_id, user_id="u-admin", role="admin"),
                Membership(org_id=org_b_id, user_id="u-other", role="admin"),
                Assessment(
                    id="asmt-a1", org_id=org_a_id, control_id="ctrl-1", status="implemented"
                ),
                Assessment(id="asmt-a2", org_id=org_a_id, control_id="ctrl-2", status="gap"),
                Assessment(id="asmt-b1", org_id=org_b_id, control_id="ctrl-1", status="gap"),
                AcademyCertificate(
                    public_code="CYFRA-CERT-001",
                    holder_initials="A. M.",
                    program_title="Two-Day Practitioner Security Workshop",
                ),
                PartnerGrant(partner_subject="partner-1", org_id=org_a_id, scope="read_posture"),
            ]
        )
        s.commit()

    async def override_db():  # type: ignore[no-untyped-def]
        with sync_factory() as session:
            yield SyncAsAsyncSession(session)

    def override_settings() -> Settings:
        return Settings(
            app_env="test",
            database_url="sqlite:///:memory:",
            mail_mode="disabled",
            mail_sandbox_dir=str(tmp_path),
            dev_admin_bypass_token="test-token",
            require_mfa=True,
        )

    app.dependency_overrides[get_db] = override_db
    app.dependency_overrides[get_settings] = override_settings

    with TestClient(app) as client:
        yield client, {"org_a": org_a_id, "org_b": org_b_id}

    app.dependency_overrides.clear()
    sync_engine.dispose()


def _hdr(subject: str, mfa: str = "true") -> dict[str, str]:
    return {
        "Authorization": "Bearer test-token",
        "X-Dev-User": subject,
        "X-Dev-MFA": mfa,
    }


def test_cross_tenant_idor_and_rbac_matrix(shield_env: tuple[TestClient, dict[str, str]]) -> None:
    client, ids = shield_env
    org_a, org_b = ids["org_a"], ids["org_b"]

    # Viewer in Org A cannot access Org B -> 404
    assert client.get(f"/api/v1/orgs/{org_b}/assets", headers=_hdr("sub-viewer")).status_code == 404
    assert (
        client.get(f"/api/v1/orgs/{org_b}/assessments", headers=_hdr("sub-admin")).status_code
        == 404
    )

    # Viewer can read Org A, cannot mutate -> 403
    assert client.get(f"/api/v1/orgs/{org_a}/assets", headers=_hdr("sub-viewer")).status_code == 200
    assert (
        client.post(
            f"/api/v1/orgs/{org_a}/assets",
            headers=_hdr("sub-viewer"),
            json={"name": "Portal", "asset_type": "application"},
        ).status_code
        == 403
    )

    # Editor can create asset & risk, cannot register domain or view audit -> 403
    created = client.post(
        f"/api/v1/orgs/{org_a}/assets",
        headers=_hdr("sub-editor"),
        json={"name": "Customer Portal", "asset_type": "application"},
    )
    assert created.status_code == 201
    assert (
        client.post(
            f"/api/v1/orgs/{org_a}/domains",
            headers=_hdr("sub-editor"),
            json={"hostname": "app.example.in"},
        ).status_code
        == 403
    )
    assert client.get(f"/api/v1/orgs/{org_a}/audit", headers=_hdr("sub-editor")).status_code == 403

    # Readiness score & N/A rationale validation
    asmts = client.get(f"/api/v1/orgs/{org_a}/assessments", headers=_hdr("sub-viewer")).json()
    assert asmts["readiness_score"] == 50.0
    assert asmts["assessment_coverage_pct"] == 100.0
    assert (
        client.patch(
            f"/api/v1/orgs/{org_a}/assessments/asmt-a2",
            headers=_hdr("sub-editor"),
            json={"status": "not_applicable", "rationale": ""},
        ).status_code
        == 400
    )


def test_evidence_quarantine_and_unsafe_upload_blocked(
    shield_env: tuple[TestClient, dict[str, str]],
) -> None:
    client, ids = shield_env
    org_a = ids["org_a"]

    # Unsafe HTML/SVG upload rejected
    bad = client.post(
        f"/api/v1/orgs/{org_a}/evidence/uploads",
        headers=_hdr("sub-editor"),
        json={"filename": "xss.html", "content_type": "text/html", "size_bytes": 120},
    )
    assert bad.status_code == 400

    # Valid PDF upload -> quarantine
    grant = client.post(
        f"/api/v1/orgs/{org_a}/evidence/uploads",
        headers=_hdr("sub-editor"),
        json={"filename": "policy.pdf", "content_type": "application/pdf", "size_bytes": 2048},
    )
    assert grant.status_code == 201
    ev_id = grant.json()["evidence_id"]

    digest = hashlib.sha256(b"%PDF-1.7 sample").hexdigest()
    done = client.post(
        f"/api/v1/orgs/{org_a}/evidence/{ev_id}/complete",
        headers=_hdr("sub-editor"),
        json={"sha256": digest},
    )
    assert done.status_code == 200
    assert done.json()["status"] == "quarantined"

    # Worker malware/executable header check
    assert inspect_quarantined_evidence(b"%PDF-1.7 sample", digest)["status"] == "verified"
    exe_bytes = b"MZ\x90\x00bad"
    exe_digest = hashlib.sha256(exe_bytes).hexdigest()
    assert inspect_quarantined_evidence(exe_bytes, exe_digest)["status"] == "rejected"


def test_ssrf_and_domain_verification_controls(
    shield_env: tuple[TestClient, dict[str, str]],
) -> None:
    client, ids = shield_env
    org_a = ids["org_a"]

    for bad_host in ["127.0.0.1", "169.254.169.254", "localhost", "db.internal"]:
        res = client.post(
            f"/api/v1/orgs/{org_a}/domains",
            headers=_hdr("sub-admin"),
            json={"hostname": bad_host},
        )
        assert res.status_code == 400

    reg = client.post(
        f"/api/v1/orgs/{org_a}/domains",
        headers=_hdr("sub-admin"),
        json={"hostname": "portal.example.in"},
    )
    assert reg.status_code == 201
    domain_id = reg.json()["id"]

    # Unverified domain cannot be scanned -> 403
    assert (
        client.post(
            f"/api/v1/orgs/{org_a}/scans",
            headers=_hdr("sub-admin"),
            json={"domain_id": domain_id, "scope": "passive_headers"},
        ).status_code
        == 403
    )

    # Verify domain in sandbox, then scan succeeds
    assert (
        client.post(
            f"/api/v1/orgs/{org_a}/domains/{domain_id}/verify",
            headers=_hdr("sub-admin"),
        ).status_code
        == 200
    )
    scan = client.post(
        f"/api/v1/orgs/{org_a}/scans",
        headers=_hdr("sub-admin"),
        json={"domain_id": domain_id, "scope": "passive_headers"},
    )
    assert scan.status_code == 202

    # DNS rebinding / metadata IP check in SSRF resolver & worker
    def fake_bad_resolver(_host: str, _port: object) -> list[tuple[object, ...]]:
        return [(2, 1, 6, "", ("169.254.169.254", 0))]

    with pytest.raises(ValueError):
        resolve_and_validate_hostname("rebind.example.in", resolver=fake_bad_resolver)  # type: ignore[arg-type]

    def fake_good_resolver(_host: str, _port: object) -> list[tuple[object, ...]]:
        return [(2, 1, 6, "", ("93.184.216.34", 0))]

    dry_run = execute_restricted_scan_dry_run(
        "portal.example.in", "passive_headers", resolver=fake_good_resolver
    )
    assert dry_run["status"] == "completed"


def test_academy_billing_webhook_and_partner_view(
    shield_env: tuple[TestClient, dict[str, str]],
) -> None:
    client, ids = shield_env
    org_a = ids["org_a"]

    # Academy enrolment & opaque certificate lookup
    enrol = client.post(
        "/api/v1/academy/enrolments",
        json={
            "learner_name": "Kiran Das",
            "learner_email": "kiran@example.in",
            "course_slug": "two-day-security-workshop",
            "cohort_label": "2027-Q1",
        },
    )
    assert enrol.status_code == 202

    cert = client.get("/api/v1/academy/certificates/CYFRA-CERT-001")
    assert cert.status_code == 200
    assert cert.json()["valid"] is True
    assert cert.json()["holder_initials"] == "A. M."

    # Phase 3 webhook HMAC + replay protection
    ts = str(int(time.time()))
    raw = json.dumps({"event": "invoice.paid"}).encode("utf-8")
    sig = hmac.new(b"test-token", f"{ts}.".encode() + raw, hashlib.sha256).hexdigest()

    bad_sig = client.post(
        "/api/v1/billing/webhooks/billing_sandbox",
        content=raw,
        headers={
            "X-Webhook-Signature": "0" * 64,
            "X-Webhook-Timestamp": ts,
            "X-Webhook-Event-Id": "evt-1",
        },
    )
    assert bad_sig.status_code == 401

    ok_wh = client.post(
        "/api/v1/billing/webhooks/billing_sandbox",
        content=raw,
        headers={
            "X-Webhook-Signature": sig,
            "X-Webhook-Timestamp": ts,
            "X-Webhook-Event-Id": "evt-1",
        },
    )
    assert ok_wh.status_code == 202

    replay_wh = client.post(
        "/api/v1/billing/webhooks/billing_sandbox",
        content=raw,
        headers={
            "X-Webhook-Signature": sig,
            "X-Webhook-Timestamp": ts,
            "X-Webhook-Event-Id": "evt-1",
        },
    )
    assert replay_wh.status_code == 409

    # Phase 4 partner view sees only granted Org A
    partner = client.get(
        "/api/v1/partner/orgs",
        headers={"Authorization": "Bearer test-token", "X-Partner-Subject": "partner-1"},
    )
    assert partner.status_code == 200
    assert [o["org_id"] for o in partner.json()] == [org_a]

    # Phase 4 integration config
    integ = client.post(
        f"/api/v1/orgs/{org_a}/integrations",
        headers=_hdr("sub-admin"),
        json={"integration_type": "cloud_posture", "target_label": "AWS ReadOnly"},
    )
    assert integ.status_code == 201
