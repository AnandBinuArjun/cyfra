import type { Metadata } from "next";
import { ShieldEarlyAccessForm } from "@/components/LeadForms";
import { PageHeader } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Shield Early Access | CYFRA",
  description:
    "Apply to join CYFRA Shield as a design partner for ISO 27001 and DPDP readiness workflows.",
};

export default function ShieldEarlyAccessPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Shield", href: "/shield" },
          { label: "Early Access" },
        ]}
        eyebrow="Design-Partner Discovery"
        eyebrowTone="navy"
        title="Apply for CYFRA Shield Early Access"
        description="We are partnering with 3–5 Indian SMEs and compliance owners to shape our Phase 2 compliance posture tracker."
      />

      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">What Design Partners Receive</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
              <li>Direct input into ISO 27001 and DPDP readiness workflows</li>
              <li>Structured discovery interviews with our product and security leads</li>
              <li>Priority access to private beta once tenancy and security gates pass</li>
            </ul>
          </div>
        </div>

        <div className="rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-6 sm:p-8 lg:col-span-7">
          <h2 className="text-lg font-bold text-[#091426]">Design-Partner Application</h2>
          <p className="mt-1 mb-6 text-sm text-[#475569]">
            No pricing commitment or confidential evidence required at discovery stage.
          </p>
          <ShieldEarlyAccessForm />
        </div>
      </section>
    </div>
  );
}
