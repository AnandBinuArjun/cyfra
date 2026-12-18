"""Phase 2-4 Shield tenancy, RLS, Academy certificates, Billing sandbox, and Partner grants.

Revision ID: 0002_shield_academy_partner_rls
Revises: 0001_phase1_leads
Create Date: 2026-12-18
"""
from alembic import op
import sqlalchemy as sa

revision = "0002_shield_academy_partner_rls"
down_revision = "0001_phase1_leads"
branch_labels = None
depends_on = None

TENANT_RLS_TABLES = [
    "assets",
    "assessments",
    "tasks",
    "evidence",
    "evidence_links",
    "risks",
    "domains",
    "scan_jobs",
    "report_jobs",
    "audit_events",
    "integration_configs",
]


def upgrade() -> None:
    op.create_table(
        "organisations",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("name", sa.String(length=160), nullable=False),
        sa.Column("status", sa.String(length=32), nullable=False, server_default="active"),
        sa.Column("plan_tier", sa.String(length=32), nullable=False, server_default="starter_sandbox"),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )

    op.create_table(
        "users",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("oidc_subject", sa.String(length=160), nullable=False, unique=True),
        sa.Column("email", sa.String(length=254), nullable=False),
        sa.Column("display_name", sa.String(length=120), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )

    op.create_table(
        "memberships",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("org_id", sa.String(length=36), sa.ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False),
        sa.Column("user_id", sa.String(length=36), sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
        sa.Column("role", sa.String(length=32), nullable=False),
        sa.Column("status", sa.String(length=32), nullable=False, server_default="active"),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("org_id", "user_id", name="uq_membership_org_user"),
    )
    op.create_index("ix_memberships_org_id", "memberships", ["org_id"])

    op.create_table(
        "controls",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("framework", sa.String(length=64), nullable=False),
        sa.Column("version", sa.String(length=32), nullable=False),
        sa.Column("reference", sa.String(length=64), nullable=False),
        sa.Column("title", sa.String(length=200), nullable=False),
        sa.Column("licensed_summary", sa.Text(), nullable=False),
    )

    op.create_table(
        "assets",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("org_id", sa.String(length=36), sa.ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False),
        sa.Column("name", sa.String(length=160), nullable=False),
        sa.Column("asset_type", sa.String(length=64), nullable=False),
        sa.Column("owner_id", sa.String(length=120), nullable=True),
        sa.Column("classification", sa.String(length=32), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("org_id", "id", name="uq_assets_org_id_id"),
    )
    op.create_index("ix_assets_org_id", "assets", ["org_id"])

    op.create_table(
        "assessments",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("org_id", sa.String(length=36), sa.ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False),
        sa.Column("control_id", sa.String(length=36), sa.ForeignKey("controls.id", ondelete="RESTRICT"), nullable=False),
        sa.Column("status", sa.String(length=32), nullable=False),
        sa.Column("rationale", sa.Text(), nullable=True),
        sa.Column("reviewer_id", sa.String(length=120), nullable=True),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("org_id", "id", name="uq_assessments_org_id_id"),
        sa.UniqueConstraint("org_id", "control_id", name="uq_assessments_org_control"),
    )
    op.create_index("ix_assessments_org_status", "assessments", ["org_id", "status"])

    op.create_table(
        "tasks",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("org_id", sa.String(length=36), nullable=False),
        sa.Column("assessment_id", sa.String(length=36), nullable=False),
        sa.Column("title", sa.String(length=200), nullable=False),
        sa.Column("owner_id", sa.String(length=120), nullable=True),
        sa.Column("due_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("status", sa.String(length=32), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(["org_id", "assessment_id"], ["assessments.org_id", "assessments.id"], ondelete="CASCADE", name="fk_tasks_org_assessment"),
    )
    op.create_index("ix_tasks_org_status_due", "tasks", ["org_id", "status", "due_at"])

    op.create_table(
        "evidence",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("org_id", sa.String(length=36), sa.ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False),
        sa.Column("object_key", sa.String(length=256), nullable=False),
        sa.Column("filename", sa.String(length=200), nullable=False),
        sa.Column("content_type", sa.String(length=128), nullable=False),
        sa.Column("size_bytes", sa.Integer(), nullable=False),
        sa.Column("sha256", sa.String(length=64), nullable=True),
        sa.Column("classification", sa.String(length=32), nullable=False),
        sa.Column("review_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("status", sa.String(length=32), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("org_id", "id", name="uq_evidence_org_id_id"),
    )
    op.create_index("ix_evidence_org_status", "evidence", ["org_id", "status"])

    op.create_table(
        "evidence_links",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("org_id", sa.String(length=36), nullable=False),
        sa.Column("evidence_id", sa.String(length=36), nullable=False),
        sa.Column("assessment_id", sa.String(length=36), nullable=False),
        sa.ForeignKeyConstraint(["org_id", "evidence_id"], ["evidence.org_id", "evidence.id"], ondelete="CASCADE", name="fk_evlink_org_evidence"),
        sa.ForeignKeyConstraint(["org_id", "assessment_id"], ["assessments.org_id", "assessments.id"], ondelete="CASCADE", name="fk_evlink_org_assessment"),
        sa.UniqueConstraint("org_id", "evidence_id", "assessment_id", name="uq_evlink_unique"),
    )

    op.create_table(
        "risks",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("org_id", sa.String(length=36), sa.ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False),
        sa.Column("title", sa.String(length=200), nullable=False),
        sa.Column("likelihood", sa.Integer(), nullable=False),
        sa.Column("impact", sa.Integer(), nullable=False),
        sa.Column("treatment", sa.String(length=32), nullable=False),
        sa.Column("residual_score", sa.Integer(), nullable=False),
        sa.Column("owner_id", sa.String(length=120), nullable=True),
        sa.Column("review_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_risks_org_score", "risks", ["org_id", "residual_score"])

    op.create_table(
        "domains",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("org_id", sa.String(length=36), sa.ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False),
        sa.Column("hostname", sa.String(length=253), nullable=False),
        sa.Column("challenge_token", sa.String(length=64), nullable=False),
        sa.Column("verification_status", sa.String(length=32), nullable=False),
        sa.Column("verified_at", sa.DateTime(timezone=True), nullable=True),
        sa.UniqueConstraint("org_id", "id", name="uq_domains_org_id_id"),
        sa.UniqueConstraint("org_id", "hostname", name="uq_domains_org_hostname"),
    )

    op.create_table(
        "scan_jobs",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("org_id", sa.String(length=36), nullable=False),
        sa.Column("domain_id", sa.String(length=36), nullable=False),
        sa.Column("status", sa.String(length=32), nullable=False),
        sa.Column("scope", sa.String(length=64), nullable=False),
        sa.Column("findings_json", sa.Text(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(["org_id", "domain_id"], ["domains.org_id", "domains.id"], ondelete="CASCADE", name="fk_scanjobs_org_domain"),
    )
    op.create_index("ix_scanjobs_org_status", "scan_jobs", ["org_id", "status"])

    op.create_table(
        "report_jobs",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("org_id", sa.String(length=36), sa.ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False),
        sa.Column("report_type", sa.String(length=64), nullable=False),
        sa.Column("status", sa.String(length=32), nullable=False),
        sa.Column("summary_json", sa.Text(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )

    op.create_table(
        "audit_events",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("org_id", sa.String(length=36), sa.ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False),
        sa.Column("actor_id", sa.String(length=128), nullable=False),
        sa.Column("action", sa.String(length=64), nullable=False),
        sa.Column("target_id", sa.String(length=64), nullable=True),
        sa.Column("outcome", sa.String(length=32), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_audit_events_org_created", "audit_events", ["org_id", "created_at"])

    op.create_table(
        "academy_enrolments",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("learner_name", sa.String(length=120), nullable=False),
        sa.Column("learner_email", sa.String(length=254), nullable=False),
        sa.Column("course_slug", sa.String(length=64), nullable=False),
        sa.Column("cohort_label", sa.String(length=64), nullable=False),
        sa.Column("status", sa.String(length=32), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )

    op.create_table(
        "academy_certificates",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("public_code", sa.String(length=32), nullable=False, unique=True),
        sa.Column("holder_initials", sa.String(length=16), nullable=False),
        sa.Column("program_title", sa.String(length=160), nullable=False),
        sa.Column("issued_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("revoked", sa.Boolean(), nullable=False, server_default=sa.false()),
    )

    op.create_table(
        "webhook_events",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("provider", sa.String(length=32), nullable=False),
        sa.Column("event_id", sa.String(length=128), nullable=False),
        sa.Column("received_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("provider", "event_id", name="uq_webhook_provider_event"),
    )

    op.create_table(
        "partner_grants",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("partner_subject", sa.String(length=160), nullable=False),
        sa.Column("org_id", sa.String(length=36), sa.ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False),
        sa.Column("scope", sa.String(length=32), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("partner_subject", "org_id", name="uq_partner_org"),
    )

    op.create_table(
        "integration_configs",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("org_id", sa.String(length=36), sa.ForeignKey("organisations.id", ondelete="CASCADE"), nullable=False),
        sa.Column("integration_type", sa.String(length=32), nullable=False),
        sa.Column("enabled", sa.Boolean(), nullable=False, server_default=sa.true()),
        sa.Column("target_label", sa.String(length=160), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("org_id", "integration_type", name="uq_org_integration_type"),
    )

    # PostgreSQL Row-Level Security enforcement
    bind = op.get_bind()
    if bind.dialect.name == "postgresql":
        for table in TENANT_RLS_TABLES:
            op.execute(f"ALTER TABLE {table} ENABLE ROW LEVEL SECURITY;")
            op.execute(f"ALTER TABLE {table} FORCE ROW LEVEL SECURITY;")
            op.execute(
                f"""
                CREATE POLICY tenant_isolation_{table} ON {table}
                USING (org_id = current_setting('app.current_org_id', true))
                WITH CHECK (org_id = current_setting('app.current_org_id', true));
                """
            )


def downgrade() -> None:
    bind = op.get_bind()
    if bind.dialect.name == "postgresql":
        for table in TENANT_RLS_TABLES:
            op.execute(f"DROP POLICY IF EXISTS tenant_isolation_{table} ON {table};")

    for table in [
        "integration_configs",
        "partner_grants",
        "webhook_events",
        "academy_certificates",
        "academy_enrolments",
        "audit_events",
        "report_jobs",
        "scan_jobs",
        "domains",
        "risks",
        "evidence_links",
        "evidence",
        "tasks",
        "assessments",
        "assets",
        "controls",
        "memberships",
        "users",
        "organisations",
    ]:
        op.drop_table(table)
