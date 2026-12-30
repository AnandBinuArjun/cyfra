"use client";

import { useIntake, LocalBrief } from "./IntakeMode";
import React, { useRef, useState } from "react";
import Link from "next/link";
import { Alert, Button, Checkbox, FormField, Input, Select, Textarea } from "@cyfra/ui";
import { PRIVACY_VERSION } from "@/lib/site-config";

const API_BASE = "/api/v1";

interface ReceiptState {
  receiptId: string;
  message: string;
}

interface ApiErrorPayload {
  message?: string;
  field_errors?: Array<{ field: string; message: string }>;
}

function makeIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `cyfra-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

async function submitToApi(
  endpoint: string,
  payload: Record<string, unknown>,
  idempotencyKey: string,
): Promise<ReceiptState> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify(payload),
  });

  if (res.ok) {
    const data = (await res.json()) as { receipt_id: string; message: string };
    return { receiptId: data.receipt_id, message: data.message };
  }

  let errMsg = "Unable to submit your request right now. Please check your entries and try again.";
  try {
    const errBody = (await res.json()) as ApiErrorPayload;
    if (errBody.field_errors && errBody.field_errors.length > 0) {
      errMsg = errBody.field_errors.map((e) => `${e.field}: ${e.message}`).join(" ");
    } else if (errBody.message) {
      errMsg = errBody.message;
    }
  } catch {
    // Keep fallback error message
  }
  throw new Error(errMsg);
}

export function GuardEnquiryForm({
  defaultInterest = "web-app-vapt",
  product,
}: {
  product?: string;
  defaultInterest?:
    "web-app-vapt" | "network-cloud-review" | "iso-27001-readiness" | "general-advisory";
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [interest, setInterest] = useState(defaultInterest);
  const [timing, setTiming] = useState("");
  const [scopeSummary, setScopeSummary] = useState("");
  const [privacyAck, setPrivacyAck] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ReceiptState | null>(null);
  const keyRef = useRef(makeIdempotencyKey());
  if (!useIntake())
    return <LocalBrief subject={product ? product + " briefing" : "consultation brief"} />;

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (!privacyAck) {
      setError("Please acknowledge the Privacy Notice before submitting.");
      return;
    }
    if (scopeSummary.trim().length < 10) {
      setError("Please provide at least 10 characters describing your scope.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitToApi(
        "/leads",
        {
          name,
          email,
          organisation,
          interest,
          scope_summary: [
            product && "Product briefing — " + product,
            timing && "Preferred timing — " + timing,
            scopeSummary,
          ]
            .filter(Boolean)
            .join("\n"),
          privacy_acknowledged: privacyAck,
          privacy_version: PRIVACY_VERSION,
          marketing_opt_in: marketingOptIn,
          website,
        },
        keyRef.current,
      );
      setReceipt(result);
      keyRef.current = makeIdempotencyKey();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  }

  if (receipt) {
    return (
      <Alert tone="success" title="Enquiry recorded">
        <p>{receipt.message}</p>
        <p className="mt-2 font-mono text-xs">Reference ID: {receipt.receiptId}</p>
        <p className="mt-2 text-xs">
          Written authorisation and rules of engagement are required before any testing begins.
        </p>
      </Alert>
    );
  }

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="space-y-5">
      {error ? (
        <Alert tone="error" title="Please review your submission">
          {error}
        </Alert>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField id="guard-name" label="Full name" required>
          <Input
            id="guard-name"
            name="name"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ananya Menon"
          />
        </FormField>

        <FormField id="guard-email" label="Business email" required>
          <Input
            id="guard-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ananya@company.in"
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField id="guard-org" label="Organisation" required>
          <Input
            id="guard-org"
            name="organisation"
            required
            autoComplete="organization"
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            placeholder="Organisation name"
          />
        </FormField>

        {product ? (
          <p>
            Product briefing for <strong>{product}</strong>
          </p>
        ) : (
          <FormField id="guard-interest" label="Service interest" required>
            <Select
              id="guard-interest"
              name="interest"
              value={interest}
              onChange={(e) => setInterest(e.target.value as typeof interest)}
            >
              <option value="web-app-vapt">Web Application VAPT</option>
              <option value="network-cloud-review">Network &amp; Cloud Review</option>
              <option value="iso-27001-readiness">ISO 27001 Readiness</option>
              <option value="general-advisory">General Security Advisory</option>
            </Select>
          </FormField>
        )}
      </div>

      <FormField
        id="guard-scope"
        label="Scope summary"
        required
        hint="Describe target count, environment type, or audit timeline. Do not include passwords, API keys, or sensitive evidence."
      >
        <Textarea
          id="guard-scope"
          maxLength={1780}
          name="scope_summary"
          required
          value={scopeSummary}
          onChange={(e) => setScopeSummary(e.target.value)}
          placeholder="Example: 1 customer web portal and 12 API endpoints; target window next month."
        />
      </FormField>

      <FormField
        id="consultation-timing"
        label="Preferred consultation time"
        hint="Optional. Include your time zone. A request does not reserve a slot."
      >
        <Input
          id="consultation-timing"
          value={timing}
          maxLength={120}
          onChange={(e) => setTiming(e.target.value)}
        />
      </FormField>
      {/* Honeypot field for bot mitigation */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="guard-website">Website</label>
        <input
          id="guard-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="space-y-3 border-t border-[#E2E8F0] pt-4">
        <Checkbox
          id="guard-privacy"
          checked={privacyAck}
          onChange={(e) => setPrivacyAck(e.target.checked)}
          label={
            <span>
              I acknowledge the{" "}
              <Link href="/legal/privacy" className="font-semibold text-[#1755B8] underline">
                Privacy Notice
              </Link>{" "}
              and consent to CYFRA processing this enquiry. (Required)
            </span>
          }
        />
        <Checkbox
          id="guard-marketing"
          checked={marketingOptIn}
          onChange={(e) => setMarketingOptIn(e.target.checked)}
          label="Optional: send me practitioner guides and updates from CYFRA. I can withdraw consent at any time."
        />
      </div>

      <Button type="submit" variant="primary" size="lg" loading={submitting}>
        Submit scoped enquiry
      </Button>
    </form>
  );
}

export function AcademyWaitlistForm({
  defaultCourse = "two-day-security-workshop",
}: {
  defaultCourse?:
    "two-day-security-workshop" | "six-week-practitioner-cohort" | "corporate-team-training";
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [courseInterest, setCourseInterest] = useState(defaultCourse);
  const [privacyAck, setPrivacyAck] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ReceiptState | null>(null);
  const keyRef = useRef(makeIdempotencyKey());
  if (!useIntake()) return <LocalBrief subject="Academy request" />;

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    if (!privacyAck) {
      setError("Please acknowledge the Privacy Notice before joining the waitlist.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitToApi(
        "/academy/waitlist",
        {
          name,
          email,
          organisation,
          role_title: roleTitle || null,
          course_interest: courseInterest,
          privacy_acknowledged: privacyAck,
          privacy_version: PRIVACY_VERSION,
          marketing_opt_in: marketingOptIn,
          website,
        },
        keyRef.current,
      );
      setReceipt(result);
      keyRef.current = makeIdempotencyKey();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  }

  if (receipt) {
    return (
      <Alert tone="success" title="Waitlist registration recorded">
        <p>{receipt.message}</p>
        <p className="mt-2 font-mono text-xs">Reference ID: {receipt.receiptId}</p>
        <p className="mt-2 text-xs">
          Cohort dates, capacity, and refund terms will be shared for confirmation before any
          enrolment or fee.
        </p>
      </Alert>
    );
  }

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="space-y-5">
      {error ? (
        <Alert tone="error" title="Please review your submission">
          {error}
        </Alert>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField id="acad-name" label="Full name" required>
          <Input
            id="acad-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Rahul Nair"
          />
        </FormField>
        <FormField id="acad-email" label="Email address" required>
          <Input
            id="acad-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="rahul@company.in"
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField id="acad-org" label="Organisation or institution" required>
          <Input
            id="acad-org"
            required
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            placeholder="Organisation name"
          />
        </FormField>
        <FormField id="acad-role" label="Current role">
          <Input
            id="acad-role"
            value={roleTitle}
            onChange={(e) => setRoleTitle(e.target.value)}
            placeholder="Developer, IT Admin, Analyst..."
          />
        </FormField>
      </div>

      <FormField id="acad-course" label="Program interest" required>
        <Select
          id="acad-course"
          value={courseInterest}
          onChange={(e) => setCourseInterest(e.target.value as typeof courseInterest)}
        >
          <option value="two-day-security-workshop">Two-day Practitioner Security Workshop</option>
          <option value="six-week-practitioner-cohort">Six-week Applied Security Cohort</option>
          <option value="corporate-team-training">Corporate Team Training</option>
        </Select>
      </FormField>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="acad-website">Website</label>
        <input
          id="acad-website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="space-y-3 border-t border-[#E2E8F0] pt-4">
        <Checkbox
          id="acad-privacy"
          checked={privacyAck}
          onChange={(e) => setPrivacyAck(e.target.checked)}
          label={
            <span>
              I acknowledge the{" "}
              <Link href="/legal/privacy" className="font-semibold text-[#1755B8] underline">
                Privacy Notice
              </Link>{" "}
              for Academy waitlist notifications. (Required)
            </span>
          }
        />
        <Checkbox
          id="acad-marketing"
          checked={marketingOptIn}
          onChange={(e) => setMarketingOptIn(e.target.checked)}
          label="Optional: notify me about future workshops and security guides."
        />
      </div>

      <Button type="submit" variant="secondary" size="lg" loading={submitting}>
        Join pilot waitlist
      </Button>
    </form>
  );
}

export function ShieldEarlyAccessForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [complianceNeeds, setComplianceNeeds] = useState("");
  const [privacyAck, setPrivacyAck] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ReceiptState | null>(null);
  const keyRef = useRef(makeIdempotencyKey());
  if (!useIntake()) return <LocalBrief subject="Shield request" />;

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    if (!privacyAck) {
      setError("Please acknowledge the Privacy Notice before applying.");
      return;
    }
    if (complianceNeeds.trim().length < 10) {
      setError("Please describe your compliance workflow needs (at least 10 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitToApi(
        "/shield/early-access",
        {
          name,
          email,
          organisation,
          role_title: roleTitle,
          compliance_needs: complianceNeeds,
          privacy_acknowledged: privacyAck,
          privacy_version: PRIVACY_VERSION,
          marketing_opt_in: marketingOptIn,
          website,
        },
        keyRef.current,
      );
      setReceipt(result);
      keyRef.current = makeIdempotencyKey();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  }

  if (receipt) {
    return (
      <Alert tone="success" title="Early access application recorded">
        <p>{receipt.message}</p>
        <p className="mt-2 font-mono text-xs">Reference ID: {receipt.receiptId}</p>
        <p className="mt-2 text-xs">
          CYFRA Shield is in design-partner discovery (3–5 initial partners). No live SaaS tenant is
          provisioned automatically.
        </p>
      </Alert>
    );
  }

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="space-y-5">
      {error ? (
        <Alert tone="error" title="Please review your submission">
          {error}
        </Alert>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField id="shield-name" label="Full name" required>
          <Input
            id="shield-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Meera Krishnan"
          />
        </FormField>
        <FormField id="shield-email" label="Business email" required>
          <Input
            id="shield-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="meera@company.in"
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField id="shield-org" label="Organisation" required>
          <Input
            id="shield-org"
            required
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            placeholder="Organisation name"
          />
        </FormField>
        <FormField id="shield-role" label="Role" required>
          <Input
            id="shield-role"
            required
            value={roleTitle}
            onChange={(e) => setRoleTitle(e.target.value)}
            placeholder="Compliance Owner, CTO, IT Head"
          />
        </FormField>
      </div>

      <FormField
        id="shield-needs"
        label="Compliance & posture tracking needs"
        required
        hint="Share which frameworks (e.g. ISO 27001, DPDP readiness) you track today. Do not upload or paste confidential evidence."
      >
        <Textarea
          id="shield-needs"
          required
          value={complianceNeeds}
          onChange={(e) => setComplianceNeeds(e.target.value)}
          placeholder="Example: Tracking ISO 27001 controls and risk register across 60 employees."
        />
      </FormField>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="shield-website">Website</label>
        <input
          id="shield-website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="space-y-3 border-t border-[#E2E8F0] pt-4">
        <Checkbox
          id="shield-privacy"
          checked={privacyAck}
          onChange={(e) => setPrivacyAck(e.target.checked)}
          label={
            <span>
              I acknowledge the{" "}
              <Link href="/legal/privacy" className="font-semibold text-[#1755B8] underline">
                Privacy Notice
              </Link>{" "}
              for design-partner discovery. (Required)
            </span>
          }
        />
        <Checkbox
          id="shield-marketing"
          checked={marketingOptIn}
          onChange={(e) => setMarketingOptIn(e.target.checked)}
          label="Optional: send me Shield product updates and release milestones."
        />
      </div>

      <Button type="submit" variant="primary" size="lg" loading={submitting}>
        Apply for Shield early access
      </Button>
    </form>
  );
}
