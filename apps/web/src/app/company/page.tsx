import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Company | CYFRA",
  description:
    "About CYFRA: practitioner-led cybersecurity services, education, and compliance readiness for Indian organisations.",
};

export default function CompanyPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Company" }]}
        eyebrow="About CYFRA"
        eyebrowTone="neutral"
        title="Engineering digital resilience with clarity and restraint"
        description="CYFRA is an India-first cybersecurity company uniting Guard (services), Academy (education), and Shield (planned compliance software) under strict engineering and evidence standards."
      />

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">Protect</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Delivering honest, reproducible security assessments that help engineering
              teams fix root causes rather than chase checkbox reports.
            </p>
          </div>
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">Empower</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Building practical security capability through hands-on workshops and
              transparent learning paths.
            </p>
          </div>
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">Innovate</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Designing CYFRA Shield with tenant isolation, auditability, and Indian
              regulatory realities at the core.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/trust"
            className="text-sm font-semibold text-[#1755B8] hover:underline"
          >
            Read our Trust &amp; Security commitments &rarr;
          </Link>
          <Link
            href="/contact"
            className="text-sm font-semibold text-[#1755B8] hover:underline"
          >
            Contact CYFRA &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
