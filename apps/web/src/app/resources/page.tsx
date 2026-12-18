import type { Metadata } from "next";
import Link from "next/link";
import { StatusChip } from "@cyfra/ui";
import { PageHeader } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Resources | CYFRA",
  description:
    "Practitioner-reviewed guides on Web Application VAPT, ISO 27001 readiness, and DPDP preparation for Indian organisations.",
};

const GUIDES = [
  {
    tag: "VAPT India",
    title: "Preparing an engineering team for Web Application VAPT",
    summary:
      "How to define test boundaries, provision non-privileged and privileged test accounts, and schedule remediation retests without disrupting production.",
    href: "/resources/web-app-vapt-preparation-india",
    cta: "Read guide",
    reviewed: "2026-12-18",
  },
  {
    tag: "ISO 27001 Readiness",
    title: "Separating readiness from certification claims",
    summary:
      "What an internal gap assessment covers, why Statement of Applicability rationale matters, and how to prepare evidence for an accredited auditor.",
    href: "/resources/iso-27001-readiness-vs-certification",
    cta: "Read guide",
    reviewed: "2026-12-18",
  },
  {
    tag: "DPDP Readiness",
    title: "Practical data inventory and consent hygiene for SMEs",
    summary:
      "Structuring purpose limitation, separate marketing consent, and deletion workflows before regulatory deadlines.",
    href: "/resources/dpdp-consent-and-data-hygiene",
    cta: "Read guide",
    reviewed: "2026-12-18",
  },
];

export default function ResourcesPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
        eyebrow="Practitioner Resources"
        eyebrowTone="blue"
        title="Guides for security, engineering, and compliance leads"
        description="Direct, evidence-based references reviewed by practitioners. Long-form article CMS routes launch in Phase 2."
      />

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {GUIDES.map((guide) => (
            <article
              key={guide.title}
              className="flex flex-col justify-between rounded-[12px] border border-[#E2E8F0] p-6"
            >
              <div>
                <StatusChip tone="neutral">{guide.tag}</StatusChip>
                <h2 className="mt-4 text-lg font-bold text-[#091426]">{guide.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{guide.summary}</p>
              </div>
              <div className="mt-6 border-t border-[#E2E8F0] pt-4 flex items-center justify-between">
                <span className="font-mono text-xs text-[#475569]">
                  Reviewed {guide.reviewed}
                </span>
                <Link href={guide.href} className="text-sm font-semibold text-[#1755B8] hover:underline">
                  {guide.cta} &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
