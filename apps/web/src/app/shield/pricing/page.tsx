import type { Metadata } from "next";
import Link from "next/link";
import { Alert, StatusChip } from "@cyfra/ui";
import { PageHeader } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Shield Pricing Assumptions | CYFRA",
  description:
    "Indicative CYFRA Shield pricing assumptions subject to design-partner validation.",
};

export default function ShieldPricingPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Shield", href: "/shield" },
          { label: "Pricing" },
        ]}
        eyebrow="Indicative Only &bull; Pre-GA"
        eyebrowTone="amber"
        title="CYFRA Shield Pricing Assumptions"
        description="Proposed monthly tiers for Indian SMEs. Final pricing will be confirmed only after design-partner validation and billing sandbox review."
      />

      <section className="mx-auto max-w-[1440px] space-y-8 px-4 py-14 sm:px-6 lg:px-8">
        <Alert tone="warning" title="Non-binding planning assumptions">
          No online payments are accepted yet. Apply for design-partner early access to
          participate in discovery.
        </Alert>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-[12px] border border-[#E2E8F0] p-7">
            <StatusChip tone="blue">Starter (Assumed)</StatusChip>
            <p className="mt-4 text-3xl font-extrabold text-[#091426]">INR 3,000 – 6,000 / mo</p>
            <p className="mt-2 text-sm text-[#475569]">
              Core asset inventory, single-framework readiness tracking, tasks, and risk register.
            </p>
          </div>
          <div className="rounded-[12px] border border-[#E2E8F0] p-7">
            <StatusChip tone="crimson">Growth (Assumed)</StatusChip>
            <p className="mt-4 text-3xl font-extrabold text-[#091426]">INR 10,000 – 20,000 / mo</p>
            <p className="mt-2 text-sm text-[#475569]">
              Multi-framework mapping (ISO 27001 + DPDP), evidence expiry alerts, reports, and partner view.
            </p>
          </div>
        </div>

        <Link
          href="/shield/early-access"
          className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#960E2B]"
        >
          Apply for early access
        </Link>
      </section>
    </div>
  );
}
