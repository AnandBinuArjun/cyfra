import { pageMeta } from "@/lib/page-meta";
import Link from "next/link";
import { PageHeader } from "@/components/PageShell";

export const metadata = pageMeta({
  title: "Partners | CYFRA",
  description: "Partnering with auditors, vCISOs, and compliance advisors.",
});

export default function PartnersPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Partners" }]}
        eyebrow="CYFRA Partner Program"
        eyebrowTone="navy"
        title="Partner with CYFRA for audit readiness and VAPT"
        description="Designed for independent auditors, compliance consultants, and technology advisors supporting Indian SMEs."
      />
      <section className="mx-auto max-w-[1440px] space-y-6 px-4 py-14 sm:px-6 lg:px-8">
        <p className="max-w-3xl text-sm leading-relaxed text-[#475569]">
          Partner access in CYFRA Shield is strictly opt-in per client organisation (`PartnerGrant`)
          and scoped to read-only posture summaries without raw evidence exposure.
        </p>
        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#960E2B]"
        >
          Discuss a partnership
        </Link>
      </section>
    </div>
  );
}
