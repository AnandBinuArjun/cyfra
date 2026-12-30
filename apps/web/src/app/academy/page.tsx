import { pageMeta } from "@/lib/page-meta";
import Link from "next/link";
import { PageHeader } from "@/components/PageShell";

export const metadata = pageMeta({
  title: "CYFRA Academy | Practitioner Security Education",
  description:
    "Hands-on cybersecurity workshops and applied cohorts with isolated labs. Join the pilot waitlist.",
});

export default function AcademyPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Academy" }]}
        eyebrow="CYFRA Academy &bull; Pilot Waitlist"
        eyebrowTone="blue"
        title="Practise security in a dedicated lab"
        description="CYFRA Academy focuses on hands-on defensive and application security skills for engineers, IT teams, and emerging practitioners. Pilot dates are still being planned."
        actions={
          <Link
            href="/academy/workshops"
            className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#1755B8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#124494]"
          >
            View workshops &amp; waitlist
          </Link>
        }
      />

      <section className="frame practice courses">
        <p className="kicker">Proposed curriculum</p>
        <h2>Choose your learning path</h2>
        <div className="course-options">
          <div className="rounded-[12px] border border-[#E2E8F0] p-7">
            <p className="kicker">02 days · Intensive</p>
            <h3 className="text-xl font-bold text-[#091426]">
              Two-Day Security Workshop
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Focused practical training covering web application risks,
              authentication pitfalls, and secure remediation workflows in
              disposable, time-limited labs.
            </p>
            <p className="mt-4 text-xs text-[#475569]">
              Schedule, instructor roster, fee, and refund terms will be
              published once pilot capacity is confirmed.
            </p>
          </div>

          <div className="rounded-[12px] border border-[#E2E8F0] p-7">
            <p className="kicker">06 weeks · Guided</p>
            <h3 className="text-xl font-bold text-[#091426]">
              Six-Week Practitioner Cohort
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Structured multi-week applied security track with mentor reviews
              and a practical capstone. Participation does not guarantee
              employment.
            </p>
            <p className="mt-4 text-xs text-[#475569]">
              Hosted LMS and lab environments are isolated from corporate and
              customer networks and launch after security review.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
