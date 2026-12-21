"use client";

import React, { useState } from "react";
import Link from "next/link";
import { StatusChip } from "@cyfra/ui";

const ECOSYSTEM_ITEMS = [
  {
    id: "guard",
    index: "01",
    name: "CYFRA Guard",
    accent: "text-[#B51235]",
    border: "border-[#B51235]",
    badge: "Active Services",
    headline: "Practitioner-led assessments with written authorisation and retest.",
    description:
      "Web application and API VAPT, cloud & network configuration reviews, and ISO 27001 readiness advisory engineered for engineering clarity.",
    points: [
      "Signed Rules of Engagement prior to any active testing",
      "Reproducible findings with remediation guidance",
      "Verification retest included in engagement scope",
    ],
    href: "/guard",
    cta: "Consult with CYFRA Guard",
  },
  {
    id: "shield",
    index: "02",
    name: "CYFRA Shield",
    accent: "text-[#1755B8]",
    border: "border-[#1755B8]",
    badge: "Design-Partner Discovery",
    headline: "Security posture and compliance management built for Indian SMEs.",
    description:
      "Track assets, ISO 27001 & DPDP readiness controls, quarantined evidence, remediation tasks, and risk registers inside tenant-isolated PostgreSQL RLS boundaries.",
    points: [
      "Readiness score separated from assessment coverage",
      "Quarantined evidence vault with SHA-256 verification",
      "Verified-domain passive exposure checks",
    ],
    href: "/shield/early-access",
    cta: "Join Shield Early Access",
  },
  {
    id: "academy",
    index: "03",
    name: "CYFRA Academy",
    accent: "text-[#091426]",
    border: "border-[#091426]",
    badge: "Pilot Waitlist",
    headline: "Hands-on cybersecurity education in isolated lab environments.",
    description:
      "Two-day security workshops and six-week practitioner cohorts designed for developers, IT administrators, and emerging security engineers.",
    points: [
      "Disposable training labs isolated from production",
      "Clear prerequisites and transparent outcomes",
      "Opaque public certificate ID verification",
    ],
    href: "/academy/workshops",
    cta: "Join Academy Waitlist",
  },
];

export function EcosystemShowcase() {
  const [activeId, setActiveId] = useState("guard");
  const active = ECOSYSTEM_ITEMS.find((i) => i.id === activeId) ?? ECOSYSTEM_ITEMS[0]!;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-5" role="tablist" aria-label="CYFRA Ecosystem">
        {ECOSYSTEM_ITEMS.map((item) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(item.id)}
              className={[
                "w-full rounded-[10px] border p-5 text-left transition-all duration-200",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8]",
                isSelected
                  ? `bg-white shadow-sm ${item.border}`
                  : "border-[#E2E8F0] bg-[#F6F8FB] hover:bg-white",
              ].join(" ")}
            >
              <div className="flex items-center justify-between">
                <span className={`font-mono text-xs font-bold ${item.accent}`}>
                  {item.index} / {item.name.toUpperCase()}
                </span>
                <span className="text-xs font-semibold text-[#475569]">{item.badge}</span>
              </div>
              <p className="mt-2 text-lg font-bold text-[#091426]">{item.name}</p>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="flex flex-col justify-between rounded-[12px] border border-[#E2E8F0] bg-white p-7 shadow-xs lg:col-span-7 lg:p-10"
      >
        <div>
          <StatusChip tone={active.id === "guard" ? "crimson" : active.id === "shield" ? "blue" : "navy"}>
            {active.index} &bull; {active.badge}
          </StatusChip>
          <h3 className="mt-4 text-2xl font-bold text-[#091426]">{active.headline}</h3>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">{active.description}</p>
          <ul className="mt-6 space-y-2.5 border-t border-[#E2E8F0] pt-5 text-sm text-[#101828]">
            {active.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <span aria-hidden="true" className={`font-mono font-bold ${active.accent}`}>
                  &rarr;
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <Link
            href={active.href}
            className="inline-flex min-h-[44px] items-center rounded-[6px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#94102C]"
          >
            {active.cta}
          </Link>
        </div>
      </div>
    </div>
  );
}

const GUARD_SERVICES = [
  {
    num: "01",
    name: "Web Application Security Assessment",
    desc: "Manual + structured OWASP ASVS testing for authentication, multi-tenant access control, APIs, and business logic.",
    href: "/guard/web-app-vapt",
    deliverable: "Technical findings, reproduction steps & verification retest",
  },
  {
    num: "02",
    name: "Network and Cloud Security Review",
    desc: "IAM least-privilege, VPC segmentation, storage exposure, and perimeter review across AWS, Azure, and GCP.",
    href: "/guard/network-cloud-review",
    deliverable: "Architecture & configuration hardening roadmap",
  },
  {
    num: "03",
    name: "ISO 27001 Readiness",
    desc: "ISMS gap assessment, risk register structure, and Statement of Applicability preparation prior to external audit.",
    href: "/guard/iso-27001-readiness",
    deliverable: "Control gap matrix & evidence readiness checklist",
  },
  {
    num: "04",
    name: "Security Advisory",
    desc: "Practitioner guidance on DPDP readiness, vendor security reviews, and incident escalation planning.",
    href: "/solutions/virtual-ciso",
    deliverable: "Scoped advisory cadence & governance artefacts",
  },
];

export function GuardServicesShowcase() {
  const [selectedNum, setSelectedNum] = useState("01");
  const current = GUARD_SERVICES.find((s) => s.num === selectedNum) ?? GUARD_SERVICES[0]!;

  return (
    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
          CYFRA Guard Services
        </p>
        <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
          Understand your risks. Strengthen your defences.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
          Every engagement is governed by written authorisation and Rules of Engagement,
          delivering actionable remediation steps rather than automated scanner noise.
        </p>

        <div className="mt-8 rounded-[10px] border border-[#1E293B] bg-[#11213B] p-5">
          <p className="font-mono text-xs font-bold text-[#93C5FD]">
            SELECTED // {current.num}
          </p>
          <p className="mt-1 text-base font-bold text-white">{current.name}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
            Expected deliverable: {current.deliverable}
          </p>
        </div>

        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] items-center rounded-[6px] bg-[#B51235] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#94102C]"
          >
            Request Guard Consultation
          </Link>
        </div>
      </div>

      <div className="divide-y divide-[#1E293B] border-y border-[#1E293B] lg:col-span-7">
        {GUARD_SERVICES.map((svc) => {
          const isActive = svc.num === current.num;
          return (
            <div
              key={svc.num}
              onMouseEnter={() => setSelectedNum(svc.num)}
              className={[
                "group flex flex-col justify-between gap-4 py-6 transition-colors duration-150 sm:flex-row sm:items-center",
                isActive ? "bg-[#11213B]/60 px-4" : "px-2",
              ].join(" ")}
            >
              <div className="max-w-xl">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[#F87171]">
                    {svc.num}.
                  </span>
                  <h3 className="text-lg font-bold text-white">{svc.name}</h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                  {svc.desc}
                </p>
              </div>
              <Link
                href={svc.href}
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#93C5FD] hover:text-white hover:underline"
              >
                <span>View scope</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const SHIELD_TABS = [
  {
    id: "compliance",
    label: "Compliance",
    title: "ISO 27001 & DPDP Control Readiness",
    metricA: { label: "Readiness Score (Sample)", value: "68.4%" },
    metricB: { label: "Assessment Coverage", value: "82.0%" },
    rows: [
      { ref: "A.5.1", item: "Information security policies", status: "Implemented" },
      { ref: "A.8.24", item: "Use of cryptography", status: "In Progress" },
      { ref: "DPDP-1", item: "Notice & separate marketing consent", status: "Implemented" },
    ],
  },
  {
    id: "evidence",
    label: "Evidence",
    title: "Quarantined Evidence Vault",
    metricA: { label: "SHA-256 Verified", value: "100%" },
    metricB: { label: "Public Bucket Access", value: "Disabled" },
    rows: [
      { ref: "EV-104", item: "IAM_MFA_Policy_2026.pdf", status: "Verified" },
      { ref: "EV-108", item: "Backup_Restore_Drill_Log.txt", status: "Quarantined" },
      { ref: "EV-112", item: "Vendor_DPA_Checklist.pdf", status: "Verified" },
    ],
  },
  {
    id: "risk",
    label: "Risk",
    title: "Living Risk Register",
    metricA: { label: "Open High Risks (Sample)", value: "2" },
    metricB: { label: "Mitigation SLA", value: "Tracked" },
    rows: [
      { ref: "RSK-01", item: "Privileged service account rotation", status: "Mitigate (6/25)" },
      { ref: "RSK-02", item: "Unverified staging subdomain exposure", status: "Mitigate (8/25)" },
      { ref: "RSK-03", item: "Third-party subprocessor review", status: "Accept (3/25)" },
    ],
  },
  {
    id: "reporting",
    label: "Reporting",
    title: "Audit-Ready Posture Reports",
    metricA: { label: "Tenant Isolation", value: "PostgreSQL RLS" },
    metricB: { label: "Audit Trail", value: "Append-Only" },
    rows: [
      { ref: "RPT-01", item: "ISO 27001 Readiness Summary", status: "Exportable" },
      { ref: "RPT-02", item: "DPDP Consent & Inventory Report", status: "Exportable" },
      { ref: "RPT-03", item: "Partner Posture Summary", status: "Opt-In Grant" },
    ],
  },
];

export function ShieldProductShowcase() {
  const [tabId, setTabId] = useState("compliance");
  const active = SHIELD_TABS.find((t) => t.id === tabId) ?? SHIELD_TABS[0]!;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="CYFRA Shield features" className="flex flex-wrap gap-2">
          {SHIELD_TABS.map((tab) => {
            const selected = tab.id === active.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTabId(tab.id)}
                className={[
                  "min-h-[44px] rounded-[6px] border px-4 py-2 text-sm font-semibold transition-colors duration-150",
                  selected
                    ? "border-[#091426] bg-[#091426] text-white"
                    : "border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F6F8FB]",
                ].join(" ")}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <StatusChip tone="blue">Illustrative Preview &bull; Design-Partner Discovery</StatusChip>
      </div>

      <div
        role="tabpanel"
        className="overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-white shadow-sm"
      >
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F6F8FB] px-6 py-4">
          <div>
            <p className="font-mono text-xs font-bold text-[#1755B8]">
              SHIELD WORKSPACE // {active.label.toUpperCase()}
            </p>
            <h3 className="text-lg font-bold text-[#091426]">{active.title}</h3>
          </div>
          <span className="font-mono text-xs text-[#475569]">Sample Tenant Data</span>
        </div>

        <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
            <div className="rounded-[8px] border border-[#E2E8F0] bg-[#F6F8FB] p-4">
              <p className="text-xs font-semibold text-[#475569]">{active.metricA.label}</p>
              <p className="mt-1 text-2xl font-extrabold text-[#091426]">{active.metricA.value}</p>
            </div>
            <div className="rounded-[8px] border border-[#E2E8F0] bg-[#F6F8FB] p-4">
              <p className="text-xs font-semibold text-[#475569]">{active.metricB.label}</p>
              <p className="mt-1 text-2xl font-extrabold text-[#1755B8]">{active.metricB.value}</p>
            </div>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-label="Shield control and record preview"
            className="overflow-x-auto rounded-[8px] border border-[#E2E8F0] focus-visible:outline-2 focus-visible:outline-[#1755B8] lg:col-span-8"
          >
            <table className="min-w-full divide-y divide-[#E2E8F0] text-left text-sm">
              <thead className="bg-[#F6F8FB] text-xs font-bold uppercase text-[#091426]">
                <tr>
                  <th className="px-4 py-3">Reference</th>
                  <th className="px-4 py-3">Control / Record</th>
                  <th className="px-4 py-3">State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] bg-white">
                {active.rows.map((r) => (
                  <tr key={r.ref}>
                    <td className="px-4 py-3 font-mono text-xs font-bold text-[#091426]">{r.ref}</td>
                    <td className="px-4 py-3 text-[#475569]">{r.item}</td>
                    <td className="px-4 py-3">
                      <StatusChip tone="neutral">{r.status}</StatusChip>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-[#475569]">
          Readiness score reflects self-assessed applicable controls only and never implies
          external certification.
        </p>
        <Link
          href="/shield/early-access"
          className="inline-flex min-h-[44px] items-center rounded-[6px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#94102C]"
        >
          Join Shield Early Access
        </Link>
      </div>
    </div>
  );
}

const INDUSTRY_ITEMS = [
  {
    slug: "fintech",
    name: "Financial Services",
    challenge: "Strict buyer due diligence, API transaction integrity, and sensitive customer data boundaries.",
    services: "Web App & API VAPT, Network & Cloud Review, ISO 27001 Readiness",
    compliance: "ISO 27001 readiness, DPDP consent hygiene, audit-ready retest evidence",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    challenge: "Protecting clinical portals, patient PII, and backup isolation against ransomware exposure.",
    services: "Application VAPT, Cloud IAM Hardening, DPDP Readiness Advisory",
    compliance: "DPDP data minimisation, access control reviews, incident runbooks",
  },
  {
    slug: "saas",
    name: "SaaS and Technology",
    challenge: "Multi-tenant IDOR risks, rapid release cycles, and enterprise procurement questionnaires.",
    services: "Multi-Tenant VAPT, Cloud Security Posture, Shield Design-Partner Workspace",
    compliance: "ISO 27001 Statement of Applicability, tenant isolation verification",
  },
  {
    slug: "education",
    name: "Education",
    challenge: "Securing student/faculty portals while building practical cybersecurity skills.",
    services: "Portal VAPT, CYFRA Academy Workshops & Practitioner Cohorts",
    compliance: "Learner record minimisation, isolated training lab governance",
  },
  {
    slug: "sme",
    name: "Small and Medium Enterprises",
    challenge: "Achieving credible security baselines without full-time security team overhead.",
    services: "Guard Baseline Assessments, Virtual CISO Advisory, CYFRA Shield (Planned)",
    compliance: "Practical risk registers and prioritised remediation roadmaps",
  },
];

export function IndustryShowcase() {
  const [slug, setSlug] = useState("fintech");
  const current = INDUSTRY_ITEMS.find((i) => i.slug === slug) ?? INDUSTRY_ITEMS[0]!;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-2 lg:col-span-4" role="tablist" aria-label="Industry solutions">
        {INDUSTRY_ITEMS.map((item) => {
          const selected = item.slug === current.slug;
          return (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setSlug(item.slug)}
              className={[
                "flex min-h-[48px] w-full items-center justify-between rounded-[8px] border px-4 py-3 text-left text-sm font-bold transition-colors duration-150",
                selected
                  ? "border-[#1755B8] bg-[#EEF4FF] text-[#091426]"
                  : "border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F6F8FB]",
              ].join(" ")}
            >
              <span>{item.name}</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="rounded-[12px] border border-[#E2E8F0] bg-white p-7 lg:col-span-8 lg:p-9"
      >
        <StatusChip tone="blue">{current.name}</StatusChip>
        <h3 className="mt-4 text-2xl font-bold text-[#091426]">
          Security &amp; readiness for {current.name}
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <p className="font-mono text-xs font-bold uppercase text-[#B51235]">
              Core Challenges
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{current.challenge}</p>
          </div>
          <div>
            <p className="font-mono text-xs font-bold uppercase text-[#1755B8]">
              Recommended Services
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{current.services}</p>
          </div>
        </div>
        <div className="mt-6 border-t border-[#E2E8F0] pt-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#475569]">
            <strong>Compliance focus:</strong> {current.compliance}
          </p>
          <Link
            href={`/industries/${current.slug}`}
            className="text-sm font-semibold text-[#1755B8] hover:underline"
          >
            Explore {current.name} &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
