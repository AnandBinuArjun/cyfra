"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Alert, Checkbox, StatusChip } from "@cyfra/ui";
import { PageHeader } from "@/components/PageShell";

const QUESTIONS = [
  { id: "q1", label: "We maintain an up-to-date inventory of applications, cloud accounts, and data stores." },
  { id: "q2", label: "MFA is enforced for all administrative, cloud, and production repository accounts." },
  { id: "q3", label: "We separate marketing consent from core service processing in public forms." },
  { id: "q4", label: "We have tested backup restoration and an incident escalation contact list." },
  { id: "q5", label: "External-facing web apps and APIs have undergone VAPT within the last 12 months." },
];

export default function ReadinessToolPage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const score = Math.round(
    (Object.values(checked).filter(Boolean).length / QUESTIONS.length) * 100
  );

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Tools" },
          { label: "Readiness Questionnaire" },
        ]}
        eyebrow="Advisory Self-Check"
        eyebrowTone="blue"
        title="ISO 27001 &amp; DPDP Readiness Questionnaire"
        description="A lightweight local self-assessment to benchmark operational baseline controls. No data is transmitted or stored."
      />

      <section className="mx-auto max-w-4xl space-y-6 px-4 py-14 sm:px-6 lg:px-8">
        <Alert tone="info" title="Self-assessment disclaimer">
          This score reflects your self-reported responses only and does not constitute
          certification or legal compliance verification.
        </Alert>

        <div className="space-y-4 rounded-[12px] border border-[#E2E8F0] p-6">
          {QUESTIONS.map((q) => (
            <Checkbox
              key={q.id}
              id={q.id}
              checked={Boolean(checked[q.id])}
              onChange={(e) => setChecked((prev) => ({ ...prev, [q.id]: e.target.checked }))}
              label={q.label}
            />
          ))}
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-6 sm:flex-row sm:items-center">
          <div>
            <StatusChip tone="navy">Self-Assessed Baseline: {score}%</StatusChip>
            <p className="mt-2 text-sm text-[#475569]">
              Want a structured gap review or Shield design-partner workspace?
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#960E2B]"
          >
            Request Guard review
          </Link>
        </div>
      </section>
    </div>
  );
}
