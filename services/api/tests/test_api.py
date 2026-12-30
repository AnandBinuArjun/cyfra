import json
from pathlib import Path

from fastapi.testclient import TestClient


def test_health_endpoint(test_client: tuple[TestClient, Path]) -> None:
    client, _ = test_client
    res = client.get("/api/v1/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_guard_lead_submission_and_sandbox_mail(
    test_client: tuple[TestClient, Path],
) -> None:
    client, mail_dir = test_client
    payload = {
        "name": "Ananya Menon",
        "email": "ananya@example.in",
        "organisation": "Kochi FinTech Pvt Ltd",
        "interest": "web-app-vapt",
        "scope_summary": "Customer web portal and 14 REST endpoints prior to audit.",
        "privacy_acknowledged": True,
        "privacy_version": "2026-12",
        "marketing_opt_in": False,
        "website": "",
    }
    res = client.post("/api/v1/leads", json=payload, headers={"Idempotency-Key": "key-1"})
    assert res.status_code == 202
    data = res.json()
    assert data["status"] == "accepted"
    receipt_id = data["receipt_id"]

    mail_file = mail_dir / f"{receipt_id}.json"
    assert mail_file.exists()
    mail_data = json.loads(mail_file.read_text(encoding="utf-8"))
    assert mail_data["to"] == "ananya@example.in"
    assert mail_data["mode"] == "sandbox"

    # Idempotent replay returns identical receipt
    replay = client.post("/api/v1/leads", json=payload, headers={"Idempotency-Key": "key-1"})
    assert replay.status_code == 202
    assert replay.json()["receipt_id"] == receipt_id

    # Same key with different payload returns 409 conflict
    modified = {**payload, "organisation": "Different Org"}
    conflict = client.post("/api/v1/leads", json=modified, headers={"Idempotency-Key": "key-1"})
    assert conflict.status_code == 409
    assert conflict.json()["code"] == "conflict"


def test_validation_and_honeypot_return_400(
    test_client: tuple[TestClient, Path],
) -> None:
    client, _ = test_client
    res = client.post(
        "/api/v1/leads",
        json={
            "name": "A",
            "email": "not-an-email",
            "organisation": "Org",
            "interest": "web-app-vapt",
            "scope_summary": "short",
            "privacy_acknowledged": False,
            "privacy_version": "2026-12",
            "website": "http://spam.invalid",
        },
    )
    assert res.status_code == 400
    body = res.json()
    assert body["code"] == "validation_error"
    assert len(body["field_errors"]) >= 3


def test_academy_waitlist_and_shield_early_access(
    test_client: tuple[TestClient, Path],
) -> None:
    client, _ = test_client
    waitlist_res = client.post(
        "/api/v1/academy/waitlist",
        json={
            "name": "Rahul Nair",
            "email": "rahul@example.in",
            "organisation": "Malabar Cloud Systems",
            "role_title": "Security Analyst",
            "course_interest": "two-day-security-workshop",
            "privacy_acknowledged": True,
            "privacy_version": "2026-12",
            "marketing_opt_in": True,
        },
    )
    assert waitlist_res.status_code == 202

    shield_res = client.post(
        "/api/v1/shield/early-access",
        json={
            "name": "Meera Krishnan",
            "email": "meera@example.in",
            "organisation": "Travancore HealthTech",
            "role_title": "Compliance Lead",
            "compliance_needs": "ISO 27001 readiness tracking and DPDP evidence workflows.",
            "privacy_acknowledged": True,
            "privacy_version": "2026-12",
            "marketing_opt_in": False,
        },
    )
    assert shield_res.status_code == 202


def test_rate_limiting_returns_429(test_client: tuple[TestClient, Path]) -> None:
    client, _ = test_client
    payload = {
        "name": "Vikram Rao",
        "email": "vikram@example.in",
        "organisation": "Deccan SaaS",
        "role_title": "Engineer",
        "course_interest": "six-week-practitioner-cohort",
        "privacy_acknowledged": True,
        "privacy_version": "2026-12",
    }
    for _ in range(5):
        res = client.post("/api/v1/academy/waitlist", json=payload)
        assert res.status_code == 202

    blocked = client.post("/api/v1/academy/waitlist", json=payload)
    assert blocked.status_code == 429
    assert blocked.json()["code"] == "rate_limited"


def test_admin_rbac_mfa_and_audit_flow(test_client: tuple[TestClient, Path]) -> None:
    client, _ = test_client
    create_res = client.post(
        "/api/v1/leads",
        json={
            "name": "Priya Nair",
            "email": "priya@example.in",
            "organisation": "Southern Logistics",
            "interest": "iso-27001-readiness",
            "scope_summary": "Gap assessment for 80-person SaaS operations team.",
            "privacy_acknowledged": True,
            "privacy_version": "2026-12",
            "marketing_opt_in": True,
        },
    )
    lead_id = create_res.json()["receipt_id"]

    # Unauthenticated -> 401
    assert client.get("/api/v1/admin/leads").status_code == 401

    # Missing MFA -> 403
    no_mfa = client.get(
        "/api/v1/admin/leads",
        headers={
            "Authorization": "Bearer test-admin-token",
            "X-Dev-Role": "sales",
            "X-Dev-MFA": "false",
        },
    )
    assert no_mfa.status_code == 403

    # Sales with MFA can list and update, but cannot export or delete
    sales_headers = {
        "Authorization": "Bearer test-admin-token",
        "X-Dev-Role": "sales",
        "X-Dev-MFA": "true",
    }
    listed = client.get("/api/v1/admin/leads", headers=sales_headers)
    assert listed.status_code == 200
    assert listed.json()["items"][0]["id"] == lead_id
    assert listed.json()["items"][0]["marketing_opt_in"] is True

    patched = client.patch(
        f"/api/v1/admin/leads/{lead_id}",
        headers=sales_headers,
        json={"status": "qualified", "assignee": "sales-lead-1"},
    )
    assert patched.status_code == 200
    assert patched.json()["status"] == "qualified"

    assert client.get("/api/v1/admin/leads/export", headers=sales_headers).status_code == 403
    assert client.delete(f"/api/v1/admin/leads/{lead_id}", headers=sales_headers).status_code == 403

    # Security admin with MFA can export, delete, and inspect audit log
    sec_headers = {
        "Authorization": "Bearer test-admin-token",
        "X-Dev-Role": "security_admin",
        "X-Dev-MFA": "true",
    }
    exported = client.get("/api/v1/admin/leads/export", headers=sec_headers)
    assert exported.status_code == 200
    assert "priya@example.in" in exported.text

    deleted = client.delete(f"/api/v1/admin/leads/{lead_id}", headers=sec_headers)
    assert deleted.status_code == 204

    audit = client.get("/api/v1/admin/audit", headers=sec_headers)
    assert audit.status_code == 200
    actions = {ev["action"] for ev in audit.json()}
    assert {"leads.list", "leads.update", "leads.export", "leads.delete"}.issubset(actions)


def test_csv_keeps_user_submitted_text_literal() -> None:
    from app.main import _spreadsheet_text

    assert _spreadsheet_text("Example") == "Example"
    assert _spreadsheet_text(" =1+1") == "' =1+1"
    assert _spreadsheet_text("+44 123") == "'+44 123"
