import json
import secrets
from dataclasses import dataclass
from typing import Annotated, Literal

from fastapi import APIRouter, Depends, Header, HTTPException, Request, status
from pydantic import BaseModel, ConfigDict, Field, field_validator
from sqlalchemy import and_, desc, select, text
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import Settings, get_settings
from app.db import get_db
from app.models import utcnow
from app.models_phase2 import (
    Assessment,
    Asset,
    AuditEvent,
    Control,
    Domain,
    Evidence,
    IntegrationConfig,
    Membership,
    ReportJob,
    Risk,
    ScanJob,
    Task,
    User,
)
from app.security import _decode_oidc_token
from app.ssrf import validate_scan_hostname

router = APIRouter(prefix="/api/v1/orgs/{org_id}", tags=["shield"])

ALLOWED_EVIDENCE_MIME = {
    "application/pdf",
    "image/png",
    "image/jpeg",
    "text/plain",
    "application/json",
}
MAX_EVIDENCE_BYTES = 25 * 1024 * 1024


@dataclass(frozen=True)
class OrgContext:
    org_id: str
    user_id: str
    subject: str
    role: str  # viewer | editor | admin


async def get_org_context(
    org_id: str,
    request: Request,
    authorization: Annotated[str | None, Header()] = None,
    x_dev_user: Annotated[str | None, Header()] = None,
    x_dev_mfa: Annotated[str | None, Header()] = None,
    db: AsyncSession = Depends(get_db),
    settings: Settings = Depends(get_settings),
) -> OrgContext:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required."
        )
    token = authorization.removeprefix("Bearer ").strip()

    if (
        settings.app_env != "production"
        and settings.dev_admin_bypass_token
        and token == settings.dev_admin_bypass_token
    ):
        subject = (x_dev_user or "").strip()
        mfa_ok = (x_dev_mfa or "false").lower() == "true"
        if not subject:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing user subject."
            )
    else:
        try:
            claims = _decode_oidc_token(token, settings)
        except Exception as exc:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token."
            ) from exc
        subject = str(claims.get("sub") or "")
        amr = claims.get("amr")
        mfa_ok = isinstance(amr, list) and any(str(m) in {"mfa", "otp", "hwk", "swk"} for m in amr)

    if settings.require_mfa and not mfa_ok:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="MFA required.")

    user = await db.scalar(select(User).where(User.oidc_subject == subject))
    if user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Resource not found.")

    membership = await db.scalar(
        select(Membership).where(
            and_(
                Membership.org_id == org_id,
                Membership.user_id == user.id,
                Membership.status == "active",
            )
        )
    )
    if membership is None:
        # Return 404 to prevent cross-tenant org enumeration
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Resource not found.")

    # Set PostgreSQL transaction-local RLS context when running against PostgreSQL
    bind = getattr(db, "bind", None)
    if bind is not None and getattr(bind.dialect, "name", "") == "postgresql":
        await db.execute(
            text("SELECT set_config('app.current_org_id', :oid, true)"), {"oid": org_id}
        )

    request.state.org_id = org_id
    return OrgContext(org_id=org_id, user_id=user.id, subject=subject, role=membership.role)


def require_role(*allowed: str):  # type: ignore[no-untyped-def]
    async def _checker(ctx: OrgContext = Depends(get_org_context)) -> OrgContext:
        if ctx.role not in allowed:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN, detail="Insufficient permissions."
            )
        return ctx

    return _checker


class AssetCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    name: str = Field(min_length=2, max_length=160)
    asset_type: Literal["application", "cloud_account", "database", "endpoint", "vendor"]
    owner_id: str | None = Field(default=None, max_length=120)
    classification: Literal["public", "internal", "confidential", "restricted"] = "internal"


class AssessmentUpdate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    status: Literal["not_assessed", "gap", "in_progress", "implemented", "not_applicable"]
    rationale: str | None = Field(default=None, max_length=2000)


class TaskCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    assessment_id: str
    title: str = Field(min_length=3, max_length=200)
    owner_id: str | None = Field(default=None, max_length=120)


class EvidenceUploadRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    filename: str = Field(min_length=3, max_length=200)
    content_type: str = Field(min_length=3, max_length=128)
    size_bytes: int = Field(ge=1, le=MAX_EVIDENCE_BYTES)
    classification: Literal["internal", "confidential", "restricted"] = "confidential"

    @field_validator("content_type")
    @classmethod
    def check_mime(cls, value: str) -> str:
        if value.lower() not in ALLOWED_EVIDENCE_MIME:
            raise ValueError("Unsupported or unsafe file type.")
        return value.lower()


class EvidenceCompleteRequest(BaseModel):
    sha256: str = Field(pattern=r"^[a-fA-F0-9]{64}$")


class RiskCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    title: str = Field(min_length=3, max_length=200)
    likelihood: int = Field(ge=1, le=5)
    impact: int = Field(ge=1, le=5)
    treatment: Literal["mitigate", "accept", "transfer", "avoid"]
    residual_score: int = Field(ge=1, le=25)
    owner_id: str | None = Field(default=None, max_length=120)


class DomainCreate(BaseModel):
    hostname: str = Field(min_length=3, max_length=253)


class ScanCreate(BaseModel):
    domain_id: str
    scope: Literal["passive_headers", "tls_posture"] = "passive_headers"


class ReportCreate(BaseModel):
    report_type: Literal["iso_27001_readiness", "dpdp_readiness", "risk_summary"]


class IntegrationCreate(BaseModel):
    integration_type: Literal["cloud_posture", "webhook_export"]
    target_label: str = Field(min_length=2, max_length=160)


@router.get("/assets")
async def list_assets(
    ctx: OrgContext = Depends(require_role("viewer", "editor", "admin")),
    db: AsyncSession = Depends(get_db),
) -> list[dict[str, object]]:
    rows = (await db.scalars(select(Asset).where(Asset.org_id == ctx.org_id))).all()
    return [
        {
            "id": r.id,
            "org_id": r.org_id,
            "name": r.name,
            "asset_type": r.asset_type,
            "owner_id": r.owner_id,
            "classification": r.classification,
        }
        for r in rows
    ]


@router.post("/assets", status_code=status.HTTP_201_CREATED)
async def create_asset(
    payload: AssetCreate,
    ctx: OrgContext = Depends(require_role("editor", "admin")),
    db: AsyncSession = Depends(get_db),
) -> dict[str, object]:
    asset = Asset(
        org_id=ctx.org_id,
        name=payload.name,
        asset_type=payload.asset_type,
        owner_id=payload.owner_id,
        classification=payload.classification,
    )
    db.add(asset)
    await db.flush()
    db.add(
        AuditEvent(
            org_id=ctx.org_id,
            actor_id=ctx.subject,
            action="assets.create",
            target_id=asset.id,
            outcome="success",
        )
    )
    await db.commit()
    return {
        "id": asset.id,
        "org_id": asset.org_id,
        "name": asset.name,
        "asset_type": asset.asset_type,
    }


@router.get("/assessments")
async def list_assessments(
    ctx: OrgContext = Depends(require_role("viewer", "editor", "admin")),
    db: AsyncSession = Depends(get_db),
) -> dict[str, object]:
    rows = (await db.scalars(select(Assessment).where(Assessment.org_id == ctx.org_id))).all()
    applicable = [r for r in rows if r.status != "not_applicable"]
    assessed = [r for r in applicable if r.status != "not_assessed"]
    implemented = [r for r in assessed if r.status == "implemented"]

    readiness_score = round((len(implemented) / len(assessed)) * 100, 1) if assessed else 0.0
    coverage_pct = round((len(assessed) / len(applicable)) * 100, 1) if applicable else 0.0

    controls_map = {c.id: c for c in (await db.scalars(select(Control))).all()}
    return {
        "readiness_score": readiness_score,
        "assessment_coverage_pct": coverage_pct,
        "disclaimer": "Readiness score reflects self-assessed applicable controls only and does not imply external certification.",
        "items": [
            {
                "id": r.id,
                "control_id": r.control_id,
                "reference": controls_map[r.control_id].reference
                if r.control_id in controls_map
                else "",
                "title": controls_map[r.control_id].title if r.control_id in controls_map else "",
                "status": r.status,
                "rationale": r.rationale,
            }
            for r in rows
        ],
    }


@router.patch("/assessments/{assessment_id}")
async def update_assessment(
    assessment_id: str,
    payload: AssessmentUpdate,
    ctx: OrgContext = Depends(require_role("editor", "admin")),
    db: AsyncSession = Depends(get_db),
) -> dict[str, object]:
    row = await db.scalar(
        select(Assessment).where(
            and_(Assessment.id == assessment_id, Assessment.org_id == ctx.org_id)
        )
    )
    if row is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Assessment not found.")
    if payload.status == "not_applicable" and not (payload.rationale and payload.rationale.strip()):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Justification rationale is required when marking a control not applicable.",
        )
    row.status = payload.status
    row.rationale = payload.rationale
    row.reviewer_id = ctx.subject
    row.updated_at = utcnow()
    db.add(
        AuditEvent(
            org_id=ctx.org_id,
            actor_id=ctx.subject,
            action="assessments.update",
            target_id=row.id,
            outcome="success",
        )
    )
    await db.commit()
    return {"id": row.id, "status": row.status, "rationale": row.rationale}


@router.get("/tasks")
async def list_tasks(
    ctx: OrgContext = Depends(require_role("viewer", "editor", "admin")),
    db: AsyncSession = Depends(get_db),
) -> list[dict[str, object]]:
    rows = (await db.scalars(select(Task).where(Task.org_id == ctx.org_id))).all()
    return [
        {"id": t.id, "assessment_id": t.assessment_id, "title": t.title, "status": t.status}
        for t in rows
    ]


@router.post("/tasks", status_code=status.HTTP_201_CREATED)
async def create_task(
    payload: TaskCreate,
    ctx: OrgContext = Depends(require_role("editor", "admin")),
    db: AsyncSession = Depends(get_db),
) -> dict[str, object]:
    assessment = await db.scalar(
        select(Assessment).where(
            and_(Assessment.id == payload.assessment_id, Assessment.org_id == ctx.org_id)
        )
    )
    if assessment is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Assessment not found.")
    task = Task(
        org_id=ctx.org_id,
        assessment_id=assessment.id,
        title=payload.title,
        owner_id=payload.owner_id,
    )
    db.add(task)
    await db.flush()
    db.add(
        AuditEvent(
            org_id=ctx.org_id,
            actor_id=ctx.subject,
            action="tasks.create",
            target_id=task.id,
            outcome="success",
        )
    )
    await db.commit()
    return {"id": task.id, "title": task.title, "status": task.status}


@router.get("/evidence")
async def list_evidence(
    ctx: OrgContext = Depends(require_role("viewer", "editor", "admin")),
    db: AsyncSession = Depends(get_db),
) -> list[dict[str, object]]:
    rows = (await db.scalars(select(Evidence).where(Evidence.org_id == ctx.org_id))).all()
    return [
        {
            "id": e.id,
            "filename": e.filename,
            "content_type": e.content_type,
            "size_bytes": e.size_bytes,
            "classification": e.classification,
            "status": e.status,
            "sha256": e.sha256,
        }
        for e in rows
    ]


@router.post("/evidence/uploads", status_code=status.HTTP_201_CREATED)
async def request_evidence_upload(
    payload: EvidenceUploadRequest,
    ctx: OrgContext = Depends(require_role("editor", "admin")),
    db: AsyncSession = Depends(get_db),
) -> dict[str, object]:
    safe_name = payload.filename.replace("/", "_").replace("\\", "_")
    object_key = f"quarantine/{ctx.org_id}/{secrets.token_hex(12)}-{safe_name}"
    ev = Evidence(
        org_id=ctx.org_id,
        object_key=object_key,
        filename=safe_name,
        content_type=payload.content_type,
        size_bytes=payload.size_bytes,
        classification=payload.classification,
        status="pending_upload",
    )
    db.add(ev)
    await db.flush()
    db.add(
        AuditEvent(
            org_id=ctx.org_id,
            actor_id=ctx.subject,
            action="evidence.upload_grant",
            target_id=ev.id,
            outcome="success",
        )
    )
    await db.commit()
    return {
        "evidence_id": ev.id,
        "object_key": ev.object_key,
        "status": ev.status,
        "expires_in_seconds": 300,
    }


@router.post("/evidence/{evidence_id}/complete")
async def complete_evidence_upload(
    evidence_id: str,
    payload: EvidenceCompleteRequest,
    ctx: OrgContext = Depends(require_role("editor", "admin")),
    db: AsyncSession = Depends(get_db),
) -> dict[str, object]:
    ev = await db.scalar(
        select(Evidence).where(and_(Evidence.id == evidence_id, Evidence.org_id == ctx.org_id))
    )
    if ev is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Evidence not found.")
    ev.sha256 = payload.sha256.lower()
    ev.status = "quarantined"
    db.add(
        AuditEvent(
            org_id=ctx.org_id,
            actor_id=ctx.subject,
            action="evidence.complete",
            target_id=ev.id,
            outcome="quarantined",
        )
    )
    await db.commit()
    return {"evidence_id": ev.id, "status": ev.status, "sha256": ev.sha256}


@router.get("/risks")
async def list_risks(
    ctx: OrgContext = Depends(require_role("viewer", "editor", "admin")),
    db: AsyncSession = Depends(get_db),
) -> list[dict[str, object]]:
    rows = (await db.scalars(select(Risk).where(Risk.org_id == ctx.org_id))).all()
    return [
        {
            "id": r.id,
            "title": r.title,
            "likelihood": r.likelihood,
            "impact": r.impact,
            "treatment": r.treatment,
            "residual_score": r.residual_score,
        }
        for r in rows
    ]


@router.post("/risks", status_code=status.HTTP_201_CREATED)
async def create_risk(
    payload: RiskCreate,
    ctx: OrgContext = Depends(require_role("editor", "admin")),
    db: AsyncSession = Depends(get_db),
) -> dict[str, object]:
    risk = Risk(
        org_id=ctx.org_id,
        title=payload.title,
        likelihood=payload.likelihood,
        impact=payload.impact,
        treatment=payload.treatment,
        residual_score=payload.residual_score,
        owner_id=payload.owner_id,
    )
    db.add(risk)
    await db.flush()
    db.add(
        AuditEvent(
            org_id=ctx.org_id,
            actor_id=ctx.subject,
            action="risks.create",
            target_id=risk.id,
            outcome="success",
        )
    )
    await db.commit()
    return {"id": risk.id, "title": risk.title, "residual_score": risk.residual_score}


@router.post("/domains", status_code=status.HTTP_201_CREATED)
async def register_domain(
    payload: DomainCreate,
    ctx: OrgContext = Depends(require_role("admin")),
    db: AsyncSession = Depends(get_db),
) -> dict[str, object]:
    try:
        hostname = validate_scan_hostname(payload.hostname)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc

    domain = Domain(
        org_id=ctx.org_id,
        hostname=hostname,
        challenge_token=f"cyfra-verify={secrets.token_hex(16)}",
        verification_status="pending",
    )
    db.add(domain)
    await db.flush()
    db.add(
        AuditEvent(
            org_id=ctx.org_id,
            actor_id=ctx.subject,
            action="domains.register",
            target_id=domain.id,
            outcome="pending",
        )
    )
    await db.commit()
    return {
        "id": domain.id,
        "hostname": domain.hostname,
        "txt_record": domain.challenge_token,
        "verification_status": domain.verification_status,
    }


@router.post("/domains/{domain_id}/verify")
async def verify_domain_sandbox(
    domain_id: str,
    ctx: OrgContext = Depends(require_role("admin")),
    db: AsyncSession = Depends(get_db),
    settings: Settings = Depends(get_settings),
) -> dict[str, object]:
    domain = await db.scalar(
        select(Domain).where(and_(Domain.id == domain_id, Domain.org_id == ctx.org_id))
    )
    if domain is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Domain not found.")

    if settings.app_env == "production":
        raise HTTPException(
            status_code=status.HTTP_501_NOT_IMPLEMENTED,
            detail="Live DNS verification requires approved external resolver configuration.",
        )

    domain.verification_status = "verified"
    domain.verified_at = utcnow()
    db.add(
        AuditEvent(
            org_id=ctx.org_id,
            actor_id=ctx.subject,
            action="domains.verify",
            target_id=domain.id,
            outcome="verified",
        )
    )
    await db.commit()
    return {
        "id": domain.id,
        "hostname": domain.hostname,
        "verification_status": domain.verification_status,
    }


@router.post("/scans", status_code=status.HTTP_202_ACCEPTED)
async def create_scan_job(
    payload: ScanCreate,
    ctx: OrgContext = Depends(require_role("admin")),
    db: AsyncSession = Depends(get_db),
) -> dict[str, object]:
    domain = await db.scalar(
        select(Domain).where(and_(Domain.id == payload.domain_id, Domain.org_id == ctx.org_id))
    )
    if domain is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Domain not found.")
    if domain.verification_status != "verified":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Domain ownership must be verified before requesting a scan.",
        )

    job = ScanJob(
        org_id=ctx.org_id,
        domain_id=domain.id,
        status="queued",
        scope=payload.scope,
    )
    db.add(job)
    await db.flush()
    db.add(
        AuditEvent(
            org_id=ctx.org_id,
            actor_id=ctx.subject,
            action="scans.create",
            target_id=job.id,
            outcome="queued",
        )
    )
    await db.commit()
    return {"job_id": job.id, "domain_id": domain.id, "status": job.status, "scope": job.scope}


@router.post("/reports", status_code=status.HTTP_202_ACCEPTED)
async def create_report(
    payload: ReportCreate,
    ctx: OrgContext = Depends(require_role("editor", "admin")),
    db: AsyncSession = Depends(get_db),
) -> dict[str, object]:
    assessments = (
        await db.scalars(select(Assessment).where(Assessment.org_id == ctx.org_id))
    ).all()
    risks = (await db.scalars(select(Risk).where(Risk.org_id == ctx.org_id))).all()
    summary = {
        "report_type": payload.report_type,
        "total_assessments": len(assessments),
        "implemented": sum(1 for a in assessments if a.status == "implemented"),
        "open_risks": len(risks),
        "generated_at": utcnow().isoformat(),
    }
    job = ReportJob(
        org_id=ctx.org_id,
        report_type=payload.report_type,
        status="completed",
        summary_json=json.dumps(summary),
    )
    db.add(job)
    await db.flush()
    db.add(
        AuditEvent(
            org_id=ctx.org_id,
            actor_id=ctx.subject,
            action="reports.create",
            target_id=job.id,
            outcome="completed",
        )
    )
    await db.commit()
    return {"report_id": job.id, "status": job.status, "summary": summary}


@router.get("/audit")
async def list_org_audit(
    ctx: OrgContext = Depends(require_role("admin")),
    db: AsyncSession = Depends(get_db),
) -> list[dict[str, object]]:
    rows = (
        await db.scalars(
            select(AuditEvent)
            .where(AuditEvent.org_id == ctx.org_id)
            .order_by(desc(AuditEvent.created_at))
            .limit(100)
        )
    ).all()
    return [
        {
            "id": r.id,
            "actor_id": r.actor_id,
            "action": r.action,
            "target_id": r.target_id,
            "outcome": r.outcome,
            "created_at": r.created_at.isoformat(),
        }
        for r in rows
    ]


@router.get("/integrations")
async def list_integrations(
    ctx: OrgContext = Depends(require_role("admin")),
    db: AsyncSession = Depends(get_db),
) -> list[dict[str, object]]:
    rows = (
        await db.scalars(select(IntegrationConfig).where(IntegrationConfig.org_id == ctx.org_id))
    ).all()
    return [
        {
            "id": r.id,
            "integration_type": r.integration_type,
            "enabled": r.enabled,
            "target_label": r.target_label,
        }
        for r in rows
    ]


@router.post("/integrations", status_code=status.HTTP_201_CREATED)
async def upsert_integration(
    payload: IntegrationCreate,
    ctx: OrgContext = Depends(require_role("admin")),
    db: AsyncSession = Depends(get_db),
) -> dict[str, object]:
    cfg = IntegrationConfig(
        org_id=ctx.org_id,
        integration_type=payload.integration_type,
        target_label=payload.target_label,
    )
    db.add(cfg)
    await db.flush()
    db.add(
        AuditEvent(
            org_id=ctx.org_id,
            actor_id=ctx.subject,
            action="integrations.configure",
            target_id=cfg.id,
            outcome="success",
        )
    )
    await db.commit()
    return {
        "id": cfg.id,
        "integration_type": cfg.integration_type,
        "target_label": cfg.target_label,
    }
