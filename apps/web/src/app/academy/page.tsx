import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "CYFRA Academy | Practitioner Security Education",
  description:
    "Hands-on cybersecurity workshops and applied cohorts with isolated labs. Join the pilot waitlist.",
};

export default function AcademyPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Academy" }]}
        eyebrow="CYFRA Academy &bull; Pilot Waitlist"
        eyebrowTone="blue"
        title="Practitioner-led cybersecurity education in isolated labs"
        description="CYFRA Academy focuses on hands-on defensive and application security skills for engineers, IT teams, and emerging practitioners. Pilot cohorts are currently in waitlist."
        actions={
          <Link
            href="/academy/workshops"
            className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#1755B8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#124494]"
          >
            View workshops &amp; waitlist
          </Link>
        }
      />

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-[12px] border border-[#E2E8F0] p-7">
            <h2 className="text-xl font-bold text-[#091426]">Two-Day Security Workshop</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Focused practical training covering web application risks, authentication
              pitfalls, and secure remediation workflows in disposable, time-limited labs.
            </p>
            <p className="mt-4 text-xs text-[#475569]">
              Schedule, instructor roster, fee, and refund terms will be published once pilot
              capacity is confirmed.
            </p>
          </div>

          <div className="rounded-[12px] border border-[#E2E8F0] p-7">
            <h2 className="text-xl font-bold text-[#091426]">Six-Week Practitioner Cohort</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Structured multi-week applied security track with mentor reviews and a
              practical capstone. No guaranteed job placement claims.
            </p>
            <p className="mt-4 text-xs text-[#475569]">
              Hosted LMS and lab environments are isolated from corporate and customer
              networks and launch in Phase 2 after security review.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
