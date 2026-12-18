import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "CYFRA Guard | Security Assessments & Readiness",
  description:
    "Scoped Web Application VAPT, Network & Cloud Review, and ISO 27001 Readiness with written authorisation, evidence-backed reporting, and verification retesting.",
};

export default function GuardPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Guard" }]}
        eyebrow="CYFRA Guard"
        eyebrowTone="crimson"
        title="Evidence-backed security assessments for growing organisations"
        description="CYFRA Guard delivers practitioner-led VAPT, cloud configuration reviews, and ISO 27001 readiness. Every engagement operates under signed rules of engagement and includes remediation guidance plus verification retesting."
        actions={
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#960E2B]"
          >
            Request scoped quote
          </Link>
        }
      />

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-xl font-bold text-[#091426]">Web Application VAPT</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Deep assessment of web apps, authentication flows, multi-tenant access
              controls, and APIs aligned to OWASP ASVS.
            </p>
            <Link
              href="/guard/web-app-vapt"
              className="mt-5 inline-block text-sm font-semibold text-[#1755B8] hover:underline"
            >
              Package details &rarr;
            </Link>
          </div>

          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-xl font-bold text-[#091426]">Network &amp; Cloud Review</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Configuration, IAM, network segmentation, and public exposure review for AWS,
              Azure, GCP, and hybrid infrastructure.
            </p>
            <Link
              href="/guard/network-cloud-review"
              className="mt-5 inline-block text-sm font-semibold text-[#1755B8] hover:underline"
            >
              Package details &rarr;
            </Link>
          </div>

          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-xl font-bold text-[#091426]">ISO 27001 Readiness</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Practical gap assessment, risk register setup, and control evidence mapping
              ahead of external audit. We do not issue ISO certifications directly.
            </p>
            <Link
              href="/guard/iso-27001-readiness"
              className="mt-5 inline-block text-sm font-semibold text-[#1755B8] hover:underline"
            >
              Package details &rarr;
            </Link>
          </div>
        </div>

        <div className="mt-12 rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-6 sm:p-8">
          <h2 className="text-lg font-bold text-[#091426]">Scope &amp; Disclosure Note</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            CYFRA does not claim CERT-In empanelment or accredited certification body status
            unless verified and explicitly published. Written authorisation is mandatory
            before any active testing.
          </p>
        </div>
      </section>
    </div>
  );
}
