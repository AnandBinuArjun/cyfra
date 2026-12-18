import hashlib
import hmac
import time
from typing import Annotated, Literal

from fastapi import APIRouter, Depends, Header, HTTPException, Request, status
from pydantic import BaseModel, ConfigDict, EmailStr, Field
from sqlalchemy import and_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import Settings, get_settings
from app.db import get_db
from app.models_phase2 import (
    AcademyCertificate,
    AcademyEnrolment,
    Assessment,
    Organisation,
    PartnerGrant,
    Risk,
    WebhookEvent,
)

router = APIRouter(prefix="/api/v1", tags=["phase2-4"])


class EnrolmentCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    learner_name: str = Field(min_length=2, max_length=120)
    learner_email: EmailStr
    course_slug: Literal["two-day-security-workshop", "six-week-practitioner-cohort"]
    cohort_label: str = Field(min_length=3, max_length=64)


@router.post("/academy/enrolments", status_code=status.HTTP_202_ACCEPTED)
async def create_academy_enrolment(
    payload: EnrolmentCreate,
    db: AsyncSession = Depends(get_db),
) -> dict[str, object]:
    record = AcademyEnrolment(
        learner_name=payload.learner_name,
        learner_email=str(payload.learner_email).lower(),
        course_slug=payload.course_slug,
        cohort_label=payload.cohort_label,
    )
    db.add(record)
    await db.commit()
    return {
        "enrolment_id": record.id,
        "status": record.status,
        "lms_isolation": "Hosted LMS and disposable labs are provisioned separately after confirmation.",
    }


@router.get("/academy/certificates/{public_code}")
async def verify_academy_certificate(
    public_code: str,
    db: AsyncSession = Depends(get_db),
) -> dict[str, object]:
    cert = await db.scalar(
        select(AcademyCertificate).where(AcademyCertificate.public_code == public_code.strip())
    )
    if cert is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Certificate not found.")
    return {
        "public_code": cert.public_code,
        "holder_initials": cert.holder_initials,
        "program_title": cert.program_title,
        "issued_at": cert.issued_at.isoformat(),
        "valid": not cert.revoked,
    }


@router.post("/billing/webhooks/{provider}", status_code=status.HTTP_202_ACCEPTED)
async def receive_billing_webhook(
    provider: Literal["billing_sandbox"],
    request: Request,
    x_webhook_signature: Annotated[str | None, Header()] = None,
    x_webhook_timestamp: Annotated[str | None, Header()] = None,
    x_webhook_event_id: Annotated[str | None, Header()] = None,
    db: AsyncSession = Depends(get_db),
    settings: Settings = Depends(get_settings),
) -> dict[str, str]:
    if not x_webhook_signature or not x_webhook_timestamp or not x_webhook_event_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing webhook headers."
        )

    try:
        ts = int(x_webhook_timestamp)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid timestamp."
        ) from exc

    if abs(int(time.time()) - ts) > 300:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Stale webhook timestamp."
        )

    raw_body = await request.body()
    secret = (settings.dev_admin_bypass_token or "sandbox-webhook-secret").encode("utf-8")
    signed_payload = f"{x_webhook_timestamp}.".encode() + raw_body
    expected = hmac.new(secret, signed_payload, hashlib.sha256).hexdigest()

    if not hmac.compare_digest(expected, x_webhook_signature):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid webhook signature."
        )

    existing = await db.scalar(
        select(WebhookEvent).where(
            and_(WebhookEvent.provider == provider, WebhookEvent.event_id == x_webhook_event_id)
        )
    )
    if existing is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail="Duplicate webhook replay."
        )

    db.add(WebhookEvent(provider=provider, event_id=x_webhook_event_id))
    await db.commit()
    return {"status": "accepted", "event_id": x_webhook_event_id}


@router.get("/partner/orgs")
async def list_partner_orgs(
    x_partner_subject: Annotated[str | None, Header()] = None,
    authorization: Annotated[str | None, Header()] = None,
    db: AsyncSession = Depends(get_db),
    settings: Settings = Depends(get_settings),
) -> list[dict[str, object]]:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required."
        )
    token = authorization.removeprefix("Bearer ").strip()
    if settings.app_env == "production" or token != settings.dev_admin_bypass_token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid partner token."
        )
    if not x_partner_subject:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing partner subject."
        )

    grants = (
        await db.scalars(
            select(PartnerGrant).where(PartnerGrant.partner_subject == x_partner_subject)
        )
    ).all()
    results: list[dict[str, object]] = []
    for grant in grants:
        org = await db.get(Organisation, grant.org_id)
        if org is None:
            continue
        assessments = (
            await db.scalars(select(Assessment).where(Assessment.org_id == org.id))
        ).all()
        risks = (await db.scalars(select(Risk).where(Risk.org_id == org.id))).all()
        applicable = [a for a in assessments if a.status != "not_applicable"]
        assessed = [a for a in applicable if a.status != "not_assessed"]
        implemented = [a for a in assessed if a.status == "implemented"]
        results.append(
            {
                "org_id": org.id,
                "org_name": org.name,
                "scope": grant.scope,
                "readiness_score": round((len(implemented) / len(assessed)) * 100, 1)
                if assessed
                else 0.0,
                "open_risks": len(risks),
            }
        )
    return results
