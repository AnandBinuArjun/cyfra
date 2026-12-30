import csv
import hashlib
import io
import json
import uuid
from collections.abc import AsyncGenerator
from contextlib import asynccontextmanager
from datetime import datetime
from typing import Annotated

from fastapi import Depends, FastAPI, Header, HTTPException, Query, Request, Response, status
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, StreamingResponse
from sqlalchemy import and_, desc, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app import models_phase2  # noqa: F401
from app.config import Settings, get_settings
from app.db import Base, engine, get_db
from app.followup import queue_followup
from app.mailer import send_acknowledgement_sandbox
from app.models import AdminAuditEvent, IdempotencyRecord, Lead, MarketingConsent, utcnow
from app.phase2_4_router import router as phase2_4_router
from app.schemas import (
    AcademyWaitlistCreate,
    AdminLeadItem,
    AdminLeadPage,
    AdminLeadUpdate,
    AuditEventItem,
    ErrorResponse,
    FieldError,
    GuardLeadCreate,
    ReceiptResponse,
    ShieldEarlyAccessCreate,
)
from app.security import (
    AdminPrincipal,
    enforce_rate_limit,
    get_admin_principal,
    require_security_admin,
)
from app.shield_router import router as shield_router


@asynccontextmanager
async def lifespan(fastapi_app: FastAPI) -> AsyncGenerator[None, None]:
    settings_fn = fastapi_app.dependency_overrides.get(get_settings, get_settings)
    app_settings = settings_fn()
    if app_settings.app_env == "development" and app_settings.database_url.startswith("sqlite"):
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
    yield


app = FastAPI(
    title="CYFRA Phase 1 API",
    version="0.1.0",
    openapi_url="/api/v1/openapi.json",
    docs_url="/api/v1/docs",
    lifespan=lifespan,
)

settings = get_settings()
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=False,
    allow_methods=["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=[
        "Content-Type",
        "Authorization",
        "Idempotency-Key",
        "X-Dev-Role",
        "X-Dev-MFA",
        "X-Dev-User",
        "X-Partner-Subject",
    ],
)

app.include_router(shield_router)
app.include_router(phase2_4_router)


@app.middleware("http")
async def attach_request_id_and_headers(request: Request, call_next):  # type: ignore[no-untyped-def]
    request_id = request.headers.get("X-Request-ID") or str(uuid.uuid4())
    request.state.request_id = request_id
    response: Response = await call_next(request)
    response.headers["X-Request-ID"] = request_id
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["Cache-Control"] = "no-store"
    return response


def _request_id(request: Request) -> str:
    return str(getattr(request.state, "request_id", uuid.uuid4()))


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(
    request: Request, exc: RequestValidationError
) -> JSONResponse:
    field_errors = [
        FieldError(
            field=".".join(str(part) for part in err.get("loc", []) if part != "body"),
            message=str(err.get("msg", "Invalid value")),
        )
        for err in exc.errors()
    ]
    body = ErrorResponse(
        code="validation_error",
        message="Please check the highlighted fields and try again.",
        request_id=_request_id(request),
        field_errors=field_errors,
    )
    return JSONResponse(status_code=status.HTTP_400_BAD_REQUEST, content=body.model_dump())


@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException) -> JSONResponse:
    code_map = {
        400: "bad_request",
        401: "unauthorized",
        403: "forbidden",
        404: "not_found",
        409: "conflict",
        429: "rate_limited",
    }
    body = ErrorResponse(
        code=code_map.get(exc.status_code, "error"),
        message=str(exc.detail),
        request_id=_request_id(request),
    )
    return JSONResponse(status_code=exc.status_code, content=body.model_dump())


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, _exc: Exception) -> JSONResponse:
    body = ErrorResponse(
        code="internal_error",
        message="An unexpected error occurred.",
        request_id=_request_id(request),
    )
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, content=body.model_dump()
    )


def _hash_payload(payload: dict[str, object]) -> str:
    canonical = json.dumps(payload, sort_keys=True, default=str)
    return hashlib.sha256(canonical.encode("utf-8")).hexdigest()


async def _handle_public_submission(
    *,
    db: AsyncSession,
    app_settings: Settings,
    endpoint: str,
    idempotency_key: str | None,
    payload_dict: dict[str, object],
    lead_type: str,
    name: str,
    email: str,
    organisation: str,
    role_title: str | None,
    interest: str,
    scope_summary: str | None,
    privacy_version: str,
    marketing_opt_in: bool,
    acknowledgement_category: str,
) -> ReceiptResponse:
    request_hash = _hash_payload(payload_dict)

    if idempotency_key:
        existing = await db.scalar(
            select(IdempotencyRecord).where(
                and_(
                    IdempotencyRecord.endpoint == endpoint,
                    IdempotencyRecord.idempotency_key == idempotency_key,
                )
            )
        )
        if existing is not None:
            if existing.request_hash != request_hash:
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="Idempotency-Key was already used with a different payload.",
                )
            return ReceiptResponse.model_validate_json(existing.response_json)

    lead = Lead(
        lead_type=lead_type,
        name=name,
        email=email.lower(),
        organisation=organisation,
        role_title=role_title,
        interest=interest,
        scope_summary=scope_summary,
        privacy_version=privacy_version,
    )
    db.add(lead)
    await db.flush()

    if marketing_opt_in:
        db.add(
            MarketingConsent(
                lead_id=lead.id,
                source=endpoint,
            )
        )

    receipt = ReceiptResponse(
        receipt_id=lead.id,
        created_at=lead.created_at or utcnow(),
        message="Submission received. An acknowledgement has been recorded.",
    )

    if idempotency_key:
        db.add(
            IdempotencyRecord(
                endpoint=endpoint,
                idempotency_key=idempotency_key,
                request_hash=request_hash,
                response_json=receipt.model_dump_json(),
            )
        )

    await db.commit()

    await queue_followup(app_settings, lead_type, receipt.receipt_id)
    send_acknowledgement_sandbox(
        app_settings,
        receipt_id=lead.id,
        recipient_email=lead.email,
        recipient_name=lead.name,
        category=acknowledgement_category,
    )
    return receipt


@app.get("/api/v1/health")
async def health(app_settings: Settings = Depends(get_settings)) -> dict[str, str]:
    return {"status": "ok", "service": "cyfra-api", "mail_mode": app_settings.mail_mode}


@app.post("/api/v1/leads", status_code=status.HTTP_202_ACCEPTED, response_model=ReceiptResponse)
async def create_guard_lead(
    payload: GuardLeadCreate,
    request: Request,
    idempotency_key: Annotated[str | None, Header(alias="Idempotency-Key")] = None,
    db: AsyncSession = Depends(get_db),
    app_settings: Settings = Depends(get_settings),
) -> ReceiptResponse:
    enforce_rate_limit(request, "leads", app_settings)
    return await _handle_public_submission(
        db=db,
        app_settings=app_settings,
        endpoint="/api/v1/leads",
        idempotency_key=idempotency_key,
        payload_dict=payload.model_dump(),
        lead_type="guard_enquiry",
        name=payload.name,
        email=str(payload.email),
        organisation=payload.organisation,
        role_title=None,
        interest=payload.interest,
        scope_summary=payload.scope_summary,
        privacy_version=payload.privacy_version,
        marketing_opt_in=payload.marketing_opt_in,
        acknowledgement_category="CYFRA Guard enquiry",
    )


@app.post(
    "/api/v1/academy/waitlist",
    status_code=status.HTTP_202_ACCEPTED,
    response_model=ReceiptResponse,
)
async def create_academy_waitlist(
    payload: AcademyWaitlistCreate,
    request: Request,
    idempotency_key: Annotated[str | None, Header(alias="Idempotency-Key")] = None,
    db: AsyncSession = Depends(get_db),
    app_settings: Settings = Depends(get_settings),
) -> ReceiptResponse:
    enforce_rate_limit(request, "academy_waitlist", app_settings)
    return await _handle_public_submission(
        db=db,
        app_settings=app_settings,
        endpoint="/api/v1/academy/waitlist",
        idempotency_key=idempotency_key,
        payload_dict=payload.model_dump(),
        lead_type="academy_waitlist",
        name=payload.name,
        email=str(payload.email),
        organisation=payload.organisation,
        role_title=payload.role_title,
        interest=payload.course_interest,
        scope_summary=None,
        privacy_version=payload.privacy_version,
        marketing_opt_in=payload.marketing_opt_in,
        acknowledgement_category="CYFRA Academy waitlist",
    )


@app.post(
    "/api/v1/shield/early-access",
    status_code=status.HTTP_202_ACCEPTED,
    response_model=ReceiptResponse,
)
async def create_shield_early_access(
    payload: ShieldEarlyAccessCreate,
    request: Request,
    idempotency_key: Annotated[str | None, Header(alias="Idempotency-Key")] = None,
    db: AsyncSession = Depends(get_db),
    app_settings: Settings = Depends(get_settings),
) -> ReceiptResponse:
    enforce_rate_limit(request, "shield_early_access", app_settings)
    return await _handle_public_submission(
        db=db,
        app_settings=app_settings,
        endpoint="/api/v1/shield/early-access",
        idempotency_key=idempotency_key,
        payload_dict=payload.model_dump(),
        lead_type="shield_early_access",
        name=payload.name,
        email=str(payload.email),
        organisation=payload.organisation,
        role_title=payload.role_title,
        interest="shield-design-partner",
        scope_summary=payload.compliance_needs,
        privacy_version=payload.privacy_version,
        marketing_opt_in=payload.marketing_opt_in,
        acknowledgement_category="CYFRA Shield early access",
    )


def _to_admin_lead_item(lead: Lead, marketing_opt_in: bool) -> AdminLeadItem:
    return AdminLeadItem(
        id=lead.id,
        lead_type=lead.lead_type,
        name=lead.name,
        email=lead.email,
        organisation=lead.organisation,
        role_title=lead.role_title,
        interest=lead.interest,
        scope_summary=lead.scope_summary,
        status=lead.status,
        assignee=lead.assignee,
        notes=lead.notes,
        privacy_version=lead.privacy_version,
        marketing_opt_in=marketing_opt_in,
        created_at=lead.created_at,
        updated_at=lead.updated_at,
    )


@app.get("/api/v1/admin/leads", response_model=AdminLeadPage)
async def list_admin_leads(
    cursor: str | None = Query(default=None),
    limit: int = Query(default=20, ge=1, le=100),
    lead_status: str | None = Query(default=None, alias="status"),
    lead_type: str | None = Query(default=None),
    principal: AdminPrincipal = Depends(get_admin_principal),
    db: AsyncSession = Depends(get_db),
) -> AdminLeadPage:
    stmt = select(Lead).order_by(desc(Lead.created_at), desc(Lead.id))

    if lead_status:
        stmt = stmt.where(Lead.status == lead_status)
    if lead_type:
        stmt = stmt.where(Lead.lead_type == lead_type)
    if cursor:
        try:
            ts_str, cursor_id = cursor.split("|", 1)
            cursor_ts = datetime.fromisoformat(ts_str)
            stmt = stmt.where(
                or_(
                    Lead.created_at < cursor_ts,
                    and_(Lead.created_at == cursor_ts, Lead.id < cursor_id),
                )
            )
        except ValueError as exc:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid pagination cursor.",
            ) from exc

    rows = (await db.scalars(stmt.limit(limit + 1))).all()
    has_more = len(rows) > limit
    page_rows = rows[:limit]

    lead_ids = [row.id for row in page_rows]
    consented_ids: set[str] = set()
    if lead_ids:
        consents = (
            await db.scalars(
                select(MarketingConsent.lead_id).where(
                    and_(
                        MarketingConsent.lead_id.in_(lead_ids),
                        MarketingConsent.withdrawn_at.is_(None),
                    )
                )
            )
        ).all()
        consented_ids = set(consents)

    db.add(
        AdminAuditEvent(
            actor_id=principal.actor_id,
            actor_role=principal.role,
            action="leads.list",
            target_id=None,
            outcome="success",
            detail=f"count={len(page_rows)}",
        )
    )
    await db.commit()

    next_cursor = None
    if has_more and page_rows:
        last = page_rows[-1]
        next_cursor = f"{last.created_at.isoformat()}|{last.id}"

    return AdminLeadPage(
        items=[_to_admin_lead_item(row, row.id in consented_ids) for row in page_rows],
        next_cursor=next_cursor,
    )


@app.patch("/api/v1/admin/leads/{lead_id}", response_model=AdminLeadItem)
async def update_admin_lead(
    lead_id: str,
    payload: AdminLeadUpdate,
    principal: AdminPrincipal = Depends(get_admin_principal),
    db: AsyncSession = Depends(get_db),
) -> AdminLeadItem:
    lead = await db.get(Lead, lead_id)
    if lead is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lead not found.")

    if payload.status is not None:
        lead.status = payload.status
    if payload.assignee is not None:
        lead.assignee = payload.assignee
    if payload.notes is not None:
        lead.notes = payload.notes
    lead.updated_at = utcnow()

    has_consent = (
        await db.scalar(
            select(MarketingConsent.id).where(
                and_(
                    MarketingConsent.lead_id == lead.id,
                    MarketingConsent.withdrawn_at.is_(None),
                )
            )
        )
        is not None
    )

    db.add(
        AdminAuditEvent(
            actor_id=principal.actor_id,
            actor_role=principal.role,
            action="leads.update",
            target_id=lead.id,
            outcome="success",
            detail=f"status={lead.status}",
        )
    )
    await db.commit()
    await db.refresh(lead)
    return _to_admin_lead_item(lead, has_consent)


def _spreadsheet_text(value: str) -> str:
    """Keep user-entered values as data when opening exported CSV files."""
    if value.lstrip().startswith(("=", "+", "-", "@")) or value.startswith(("\t", "\r", "\n")):
        return "'" + value
    return value


@app.get("/api/v1/admin/leads/export")
async def export_admin_leads(
    principal: AdminPrincipal = Depends(require_security_admin),
    db: AsyncSession = Depends(get_db),
) -> StreamingResponse:
    rows = (await db.scalars(select(Lead).order_by(desc(Lead.created_at)))).all()
    buffer = io.StringIO()
    writer = csv.writer(buffer)
    writer.writerow(
        ["id", "lead_type", "name", "email", "organisation", "interest", "status", "created_at"]
    )
    for row in rows:
        writer.writerow(
            [
                row.id,
                row.lead_type,
                _spreadsheet_text(row.name),
                _spreadsheet_text(row.email),
                _spreadsheet_text(row.organisation),
                row.interest,
                row.status,
                row.created_at.isoformat(),
            ]
        )

    db.add(
        AdminAuditEvent(
            actor_id=principal.actor_id,
            actor_role=principal.role,
            action="leads.export",
            target_id=None,
            outcome="success",
            detail=f"exported={len(rows)}",
        )
    )
    await db.commit()

    buffer.seek(0)
    return StreamingResponse(
        iter([buffer.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": 'attachment; filename="cyfra-leads-export.csv"'},
    )


@app.delete("/api/v1/admin/leads/{lead_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_admin_lead(
    lead_id: str,
    principal: AdminPrincipal = Depends(require_security_admin),
    db: AsyncSession = Depends(get_db),
) -> Response:
    lead = await db.get(Lead, lead_id)
    if lead is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lead not found.")

    await db.delete(lead)
    db.add(
        AdminAuditEvent(
            actor_id=principal.actor_id,
            actor_role=principal.role,
            action="leads.delete",
            target_id=lead_id,
            outcome="success",
            detail="deleted_by_admin",
        )
    )
    await db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@app.get("/api/v1/admin/audit", response_model=list[AuditEventItem])
async def list_audit_events(
    limit: int = Query(default=50, ge=1, le=200),
    _principal: AdminPrincipal = Depends(require_security_admin),
    db: AsyncSession = Depends(get_db),
) -> list[AuditEventItem]:
    rows = (
        await db.scalars(
            select(AdminAuditEvent).order_by(desc(AdminAuditEvent.created_at)).limit(limit)
        )
    ).all()
    return [
        AuditEventItem(
            id=row.id,
            actor_id=row.actor_id,
            actor_role=row.actor_role,
            action=row.action,
            target_id=row.target_id,
            outcome=row.outcome,
            detail=row.detail,
            created_at=row.created_at,
        )
        for row in rows
    ]
