from datetime import datetime

from sqlalchemy import (
    Boolean,
    DateTime,
    ForeignKey,
    ForeignKeyConstraint,
    Index,
    Integer,
    String,
    Text,
    UniqueConstraint,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.db import Base
from app.models import new_uuid, utcnow


class Organisation(Base):
    """Shield tenant organisation."""

    __tablename__ = "organisations"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    name: Mapped[str] = mapped_column(String(160), nullable=False)
    status: Mapped[str] = mapped_column(String(32), nullable=False, default="active")
    plan_tier: Mapped[str] = mapped_column(String(32), nullable=False, default="starter_sandbox")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )


class User(Base):
    """Authenticated user identity mapped from OIDC subject."""

    __tablename__ = "users"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    oidc_subject: Mapped[str] = mapped_column(String(160), nullable=False, unique=True)
    email: Mapped[str] = mapped_column(String(254), nullable=False)
    display_name: Mapped[str] = mapped_column(String(120), nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )


class Membership(Base):
    """Tenant membership binding a user to an organisation with a least-privilege role."""

    __tablename__ = "memberships"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    org_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False
    )
    user_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False
    )
    role: Mapped[str] = mapped_column(String(32), nullable=False)  # viewer | editor | admin
    status: Mapped[str] = mapped_column(String(32), nullable=False, default="active")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )

    __table_args__ = (
        UniqueConstraint("org_id", "user_id", name="uq_membership_org_user"),
        Index("ix_memberships_org_id", "org_id"),
    )


class Asset(Base):
    """Tenant-scoped asset inventory item."""

    __tablename__ = "assets"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    org_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False
    )
    name: Mapped[str] = mapped_column(String(160), nullable=False)
    asset_type: Mapped[str] = mapped_column(String(64), nullable=False)
    owner_id: Mapped[str | None] = mapped_column(String(120), nullable=True)
    classification: Mapped[str] = mapped_column(String(32), nullable=False, default="internal")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )

    __table_args__ = (
        UniqueConstraint("org_id", "id", name="uq_assets_org_id_id"),
        Index("ix_assets_org_id", "org_id"),
    )


class Control(Base):
    """Reference compliance control (original/licensed summary only)."""

    __tablename__ = "controls"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    framework: Mapped[str] = mapped_column(String(64), nullable=False)
    version: Mapped[str] = mapped_column(String(32), nullable=False)
    reference: Mapped[str] = mapped_column(String(64), nullable=False)
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    licensed_summary: Mapped[str] = mapped_column(Text, nullable=False)


class Assessment(Base):
    """Tenant control assessment with explicit status and rationale."""

    __tablename__ = "assessments"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    org_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False
    )
    control_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("controls.id", ondelete="RESTRICT"), nullable=False
    )
    status: Mapped[str] = mapped_column(
        String(32), nullable=False, default="not_assessed"
    )  # not_assessed | gap | in_progress | implemented | not_applicable
    rationale: Mapped[str | None] = mapped_column(Text, nullable=True)
    reviewer_id: Mapped[str | None] = mapped_column(String(120), nullable=True)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow, onupdate=utcnow
    )

    __table_args__ = (
        UniqueConstraint("org_id", "id", name="uq_assessments_org_id_id"),
        UniqueConstraint("org_id", "control_id", name="uq_assessments_org_control"),
        Index("ix_assessments_org_status", "org_id", "status"),
    )


class Task(Base):
    """Remediation or readiness task linked to an assessment within the same tenant."""

    __tablename__ = "tasks"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    org_id: Mapped[str] = mapped_column(String(36), nullable=False)
    assessment_id: Mapped[str] = mapped_column(String(36), nullable=False)
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    owner_id: Mapped[str | None] = mapped_column(String(120), nullable=True)
    due_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    status: Mapped[str] = mapped_column(String(32), nullable=False, default="open")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )

    __table_args__ = (
        ForeignKeyConstraint(
            ["org_id", "assessment_id"],
            ["assessments.org_id", "assessments.id"],
            ondelete="CASCADE",
            name="fk_tasks_org_assessment",
        ),
        Index("ix_tasks_org_status_due", "org_id", "status", "due_at"),
    )


class Evidence(Base):
    """Quarantined evidence metadata (no public buckets, no execution)."""

    __tablename__ = "evidence"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    org_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False
    )
    object_key: Mapped[str] = mapped_column(String(256), nullable=False)
    filename: Mapped[str] = mapped_column(String(200), nullable=False)
    content_type: Mapped[str] = mapped_column(String(128), nullable=False)
    size_bytes: Mapped[int] = mapped_column(Integer, nullable=False)
    sha256: Mapped[str | None] = mapped_column(String(64), nullable=True)
    classification: Mapped[str] = mapped_column(String(32), nullable=False, default="confidential")
    review_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    status: Mapped[str] = mapped_column(
        String(32), nullable=False, default="pending_upload"
    )  # pending_upload | quarantined | verified | rejected
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )

    __table_args__ = (
        UniqueConstraint("org_id", "id", name="uq_evidence_org_id_id"),
        Index("ix_evidence_org_status", "org_id", "status"),
    )


class EvidenceLink(Base):
    """Composite tenant-enforced link between evidence and assessment."""

    __tablename__ = "evidence_links"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    org_id: Mapped[str] = mapped_column(String(36), nullable=False)
    evidence_id: Mapped[str] = mapped_column(String(36), nullable=False)
    assessment_id: Mapped[str] = mapped_column(String(36), nullable=False)

    __table_args__ = (
        ForeignKeyConstraint(
            ["org_id", "evidence_id"],
            ["evidence.org_id", "evidence.id"],
            ondelete="CASCADE",
            name="fk_evlink_org_evidence",
        ),
        ForeignKeyConstraint(
            ["org_id", "assessment_id"],
            ["assessments.org_id", "assessments.id"],
            ondelete="CASCADE",
            name="fk_evlink_org_assessment",
        ),
        UniqueConstraint("org_id", "evidence_id", "assessment_id", name="uq_evlink_unique"),
    )


class Risk(Base):
    """Tenant risk register entry."""

    __tablename__ = "risks"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    org_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False
    )
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    likelihood: Mapped[int] = mapped_column(Integer, nullable=False)
    impact: Mapped[int] = mapped_column(Integer, nullable=False)
    treatment: Mapped[str] = mapped_column(
        String(32), nullable=False
    )  # mitigate|accept|transfer|avoid
    residual_score: Mapped[int] = mapped_column(Integer, nullable=False)
    owner_id: Mapped[str | None] = mapped_column(String(120), nullable=True)
    review_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )

    __table_args__ = (Index("ix_risks_org_score", "org_id", "residual_score"),)


class Domain(Base):
    """Tenant domain registered for ownership verification before restricted scans."""

    __tablename__ = "domains"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    org_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False
    )
    hostname: Mapped[str] = mapped_column(String(253), nullable=False)
    challenge_token: Mapped[str] = mapped_column(String(64), nullable=False)
    verification_status: Mapped[str] = mapped_column(
        String(32), nullable=False, default="pending"
    )  # pending | verified | failed
    verified_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    __table_args__ = (
        UniqueConstraint("org_id", "id", name="uq_domains_org_id_id"),
        UniqueConstraint("org_id", "hostname", name="uq_domains_org_hostname"),
    )


class ScanJob(Base):
    """Restricted scan job bound to a verified tenant domain."""

    __tablename__ = "scan_jobs"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    org_id: Mapped[str] = mapped_column(String(36), nullable=False)
    domain_id: Mapped[str] = mapped_column(String(36), nullable=False)
    status: Mapped[str] = mapped_column(String(32), nullable=False, default="queued")
    scope: Mapped[str] = mapped_column(String(64), nullable=False, default="passive_headers")
    findings_json: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )

    __table_args__ = (
        ForeignKeyConstraint(
            ["org_id", "domain_id"],
            ["domains.org_id", "domains.id"],
            ondelete="CASCADE",
            name="fk_scanjobs_org_domain",
        ),
        Index("ix_scanjobs_org_status", "org_id", "status"),
    )


class ReportJob(Base):
    """Tenant posture report generation job."""

    __tablename__ = "report_jobs"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    org_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False
    )
    report_type: Mapped[str] = mapped_column(String(64), nullable=False)
    status: Mapped[str] = mapped_column(String(32), nullable=False, default="queued")
    summary_json: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )


class AuditEvent(Base):
    """Append-only tenant audit event."""

    __tablename__ = "audit_events"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    org_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False
    )
    actor_id: Mapped[str] = mapped_column(String(128), nullable=False)
    action: Mapped[str] = mapped_column(String(64), nullable=False)
    target_id: Mapped[str | None] = mapped_column(String(64), nullable=True)
    outcome: Mapped[str] = mapped_column(String(32), nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )

    __table_args__ = (Index("ix_audit_events_org_created", "org_id", "created_at"),)


class AcademyEnrolment(Base):
    """Phase 2 Academy enrolment record (separate from isolated LMS runtime)."""

    __tablename__ = "academy_enrolments"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    learner_name: Mapped[str] = mapped_column(String(120), nullable=False)
    learner_email: Mapped[str] = mapped_column(String(254), nullable=False)
    course_slug: Mapped[str] = mapped_column(String(64), nullable=False)
    cohort_label: Mapped[str] = mapped_column(String(64), nullable=False)
    status: Mapped[str] = mapped_column(String(32), nullable=False, default="pending_confirmation")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )


class AcademyCertificate(Base):
    """Opaque public certificate verification record with minimal personal data."""

    __tablename__ = "academy_certificates"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    public_code: Mapped[str] = mapped_column(String(32), nullable=False, unique=True)
    holder_initials: Mapped[str] = mapped_column(String(16), nullable=False)
    program_title: Mapped[str] = mapped_column(String(160), nullable=False)
    issued_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )
    revoked: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)


class WebhookEvent(Base):
    """Phase 3 billing/integration webhook replay protection."""

    __tablename__ = "webhook_events"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    provider: Mapped[str] = mapped_column(String(32), nullable=False)
    event_id: Mapped[str] = mapped_column(String(128), nullable=False)
    received_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )

    __table_args__ = (UniqueConstraint("provider", "event_id", name="uq_webhook_provider_event"),)


class PartnerGrant(Base):
    """Phase 4 partner read-only grant to an explicit client organisation."""

    __tablename__ = "partner_grants"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    partner_subject: Mapped[str] = mapped_column(String(160), nullable=False)
    org_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False
    )
    scope: Mapped[str] = mapped_column(String(32), nullable=False, default="read_posture")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )

    __table_args__ = (UniqueConstraint("partner_subject", "org_id", name="uq_partner_org"),)


class IntegrationConfig(Base):
    """Phase 4 limited integrations (max 2 supported types: cloud_posture, webhook_export)."""

    __tablename__ = "integration_configs"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    org_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False
    )
    integration_type: Mapped[str] = mapped_column(String(32), nullable=False)
    enabled: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
    target_label: Mapped[str] = mapped_column(String(160), nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )

    __table_args__ = (
        UniqueConstraint("org_id", "integration_type", name="uq_org_integration_type"),
    )
