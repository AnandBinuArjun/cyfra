from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


class FieldError(BaseModel):
    field: str
    message: str


class ErrorResponse(BaseModel):
    code: str
    message: str
    request_id: str
    field_errors: list[FieldError] = Field(default_factory=list)


class ReceiptResponse(BaseModel):
    receipt_id: str
    status: Literal["accepted"] = "accepted"
    created_at: datetime
    message: str


class BaseLeadSubmission(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    organisation: str = Field(min_length=2, max_length=160)
    privacy_acknowledged: bool
    privacy_version: str = Field(min_length=1, max_length=32)
    marketing_opt_in: bool = False
    website: str = Field(default="", max_length=200)  # Honeypot field; must remain empty

    @field_validator("privacy_acknowledged")
    @classmethod
    def must_acknowledge_privacy(cls, value: bool) -> bool:
        if not value:
            raise ValueError("Privacy notice acknowledgement is required.")
        return value

    @field_validator("website")
    @classmethod
    def honeypot_must_be_empty(cls, value: str) -> str:
        if value:
            raise ValueError("Automated submission rejected.")
        return value


class GuardLeadCreate(BaseLeadSubmission):
    interest: Literal[
        "web-app-vapt",
        "network-cloud-review",
        "iso-27001-readiness",
        "general-advisory",
    ]
    scope_summary: str = Field(min_length=10, max_length=2000)


class AcademyWaitlistCreate(BaseLeadSubmission):
    role_title: str | None = Field(default=None, max_length=120)
    course_interest: Literal[
        "two-day-security-workshop",
        "six-week-practitioner-cohort",
        "corporate-team-training",
    ]


class ShieldEarlyAccessCreate(BaseLeadSubmission):
    role_title: str = Field(min_length=2, max_length=120)
    compliance_needs: str = Field(min_length=10, max_length=2000)


class AdminLeadItem(BaseModel):
    id: str
    lead_type: str
    name: str
    email: str
    organisation: str
    role_title: str | None
    interest: str
    scope_summary: str | None
    status: str
    assignee: str | None
    notes: str | None
    privacy_version: str
    marketing_opt_in: bool
    created_at: datetime
    updated_at: datetime


class AdminLeadPage(BaseModel):
    items: list[AdminLeadItem]
    next_cursor: str | None = None


class AdminLeadUpdate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    status: Literal["new", "qualified", "contacted", "archived"] | None = None
    assignee: str | None = Field(default=None, max_length=120)
    notes: str | None = Field(default=None, max_length=2000)


class AuditEventItem(BaseModel):
    id: str
    actor_id: str
    actor_role: str
    action: str
    target_id: str | None
    outcome: str
    detail: str | None
    created_at: datetime
