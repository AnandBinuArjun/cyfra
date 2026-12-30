import { pageMeta } from "@/lib/page-meta";
import Link from "next/link";
import { PageHeader } from "@/components/PageShell";

export const metadata = pageMeta({
  title: "Assessment Methodology | CYFRA Guard",
  description:
    "How CYFRA scopes, authorises, executes, QA-reviews, and retests security engagements.",
});

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Qualification & Scoping",
    detail: "Define target assets, environments, exclusions, and timelines.",
  },
  {
    step: "02",
    title: "Written Authorisation",
    detail: "Signed Rules of Engagement and emergency contacts before any active testing.",
  },
  {
    step: "03",
    title: "Practitioner Delivery & QA",
    detail: "Manual verification paired with structured checks and peer QA review.",
  },
  {
    step: "04",
    title: "Evidence Report & Retest",
    detail: "Actionable remediation guidance followed by a scoped verification retest.",
  },
];

export default function MethodologyPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guard", href: "/guard" },
          { label: "Methodology" },
        ]}
        eyebrow="Guard Methodology"
        eyebrowTone="navy"
        title="Disciplined engagement workflow from scoping to retest"
        description="Every CYFRA Guard engagement follows a documented lifecycle designed to protect production stability and produce audit-ready evidence."
      />

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => (
            <div key={item.step} className="rounded-[12px] border border-[#E2E8F0] p-6">
              <p className="font-mono text-xs font-bold text-[#B51235]">STEP {item.step}</p>
              <h2 className="mt-2 text-lg font-bold text-[#091426]">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#960E2B]"
          >
            Discuss your scope
          </Link>
        </div>
      </section>
    </div>
  );
}
