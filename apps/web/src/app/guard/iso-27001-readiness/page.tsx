import { Report } from "@/components/Report";
import { pageMeta } from "@/lib/page-meta";
import { GuardEnquiryForm } from "@/components/LeadForms";
import { PageHeader } from "@/components/PageShell";

export const metadata = pageMeta({
  title: "ISO 27001 Readiness | CYFRA Guard",
  description:
    "Gap assessment, risk register setup, and evidence preparation for ISO/IEC 27001 readiness.",
});

export default function Iso27001ReadinessPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guard", href: "/guard" },
          { label: "ISO 27001 Readiness" },
        ]}
        eyebrow="Guard Package"
        eyebrowTone="crimson"
        title="ISO 27001 Readiness Advisory"
        description="Prepare your ISMS controls, risk register, and operational evidence before engaging an accredited external certification auditor."
      />

      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-8 lg:col-span-7">
          <div>
            <h2 className="text-xl font-bold text-[#091426]">Engagement Scope</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
              <li>Baseline gap review against your defined ISMS scope</li>
              <li>Asset inventory, risk assessment methodology, and treatment plan structure</li>
              <li>Policy and evidence readiness review with remediation owners</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#091426]">Important Clarifications</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              CYFRA provides readiness advisory only. We are not an accredited certification body
              and do not guarantee audit certification outcomes.
            </p>
          </div>
          <Report service="iso-27001-readiness" />
          <p>
            We agree delivery dates after reviewing the scope, access requirements and your release
            or audit window.
          </p>
        </div>

        <div className="rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-6 sm:p-8 lg:col-span-5">
          <h2 className="text-lg font-bold text-[#091426]">Request Readiness Scoping</h2>
          <p className="mt-1 mb-6 text-sm text-[#475569]">
            Share your team size and target audit quarter.
          </p>
          <GuardEnquiryForm defaultInterest="iso-27001-readiness" />
        </div>
      </section>
    </div>
  );
}
