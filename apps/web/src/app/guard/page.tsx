import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "CYFRA Guard | Security Assessments & Readiness",
  description:
    "Scoped Web Application VAPT, Network & Cloud Review, and ISO 27001 Readiness with written authorisation, evidence-backed reporting, and verification retesting.",
};

const GUARD_PACKAGES = [
  {
    num: "01",
    title: "Web Application & API VAPT",
    desc: "Manual-first testing of authentication, session handling, multi-tenant access control, business logic, and REST/GraphQL APIs aligned to OWASP ASVS.",
    deliverable: "Technical findings, reproduction steps & verification retest",
    href: "/guard/web-app-vapt",
  },
  {
    num: "02",
    title: "Network & Cloud Configuration Review",
    desc: "IAM least-privilege, VPC/subnet segmentation, object storage exposure, backup isolation, and perimeter hardening across AWS, Azure, and GCP.",
    deliverable: "Architecture & configuration hardening roadmap",
    href: "/guard/network-cloud-review",
  },
  {
    num: "03",
    title: "ISO 27001 Readiness Advisory",
    desc: "Baseline gap assessment, risk register setup, and Statement of Applicability evidence preparation ahead of external certification audits.",
    deliverable: "Control gap matrix & evidence readiness checklist",
    href: "/guard/iso-27001-readiness",
  },
];

export default function GuardPage() {
  return (
    <div className="bg-white">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Guard" }]}
        eyebrow="CYFRA Guard"
        eyebrowTone="crimson"
        title="Evidence-backed security assessments for growing organisations"
        description="CYFRA Guard delivers practitioner-led VAPT, cloud configuration reviews, and ISO 27001 readiness. Every engagement operates under signed rules of engagement and includes remediation guidance plus verification retesting."
        actions={
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center rounded-[6px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#94102C]"
          >
            Request scoped quote
          </Link>
        }
      />

      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#B51235]">
              Service Catalogue
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#091426]">
              Scoped engagements with verified retesting
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              CYFRA does not claim CERT-In empanelment or accredited certification body
              status unless verified and explicitly published. Written authorisation is
              mandatory before any active testing.
            </p>
            <Link
              href="/guard/methodology"
              className="mt-5 inline-block text-sm font-semibold text-[#1755B8] hover:underline"
            >
              Read our 7-stage methodology &rarr;
            </Link>
          </div>

          <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] lg:col-span-8">
            {GUARD_PACKAGES.map((pkg) => (
              <div
                key={pkg.num}
                className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center"
              >
                <div className="max-w-xl">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#B51235]">
                      {pkg.num}.
                    </span>
                    <h3 className="text-xl font-bold text-[#091426]">{pkg.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{pkg.desc}</p>
                  <p className="mt-2 font-mono text-xs text-[#091426]">
                    Deliverable: {pkg.deliverable}
                  </p>
                </div>
                <Link
                  href={pkg.href}
                  className="inline-flex min-h-[44px] shrink-0 items-center rounded-[6px] border border-[#CBD5E1] px-4 py-2 text-sm font-semibold text-[#091426] hover:border-[#1755B8] hover:text-[#1755B8]"
                >
                  Package details &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
