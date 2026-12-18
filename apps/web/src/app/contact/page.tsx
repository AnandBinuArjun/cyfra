import type { Metadata } from "next";
import Link from "next/link";
import { GuardEnquiryForm } from "@/components/LeadForms";
import { PageHeader } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Contact Sales | CYFRA",
  description:
    "Submit a scoped security enquiry for CYFRA Guard, or navigate to Academy waitlist and Shield early access.",
};

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact CYFRA"
        eyebrowTone="crimson"
        title="Speak with a security practitioner"
        description="Use this form for Guard VAPT, Cloud Review, ISO 27001 readiness, or general advisory enquiries. For Academy or Shield, use their dedicated intake pages."
      />

      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-6 sm:p-8 lg:col-span-7">
          <h2 className="text-lg font-bold text-[#091426]">Scoped Enquiry Form</h2>
          <p className="mt-1 mb-6 text-sm text-[#475569]">
            All submissions require Privacy Notice acknowledgement. Marketing updates are
            optional and recorded separately.
          </p>
          <GuardEnquiryForm />
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-base font-bold text-[#091426]">Other Intake Channels</h2>
            <ul className="mt-3 space-y-3 text-sm">
              <li>
                <Link href="/academy/workshops" className="font-semibold text-[#1755B8] hover:underline">
                  Academy Pilot Waitlist &rarr;
                </Link>
              </li>
              <li>
                <Link href="/shield/early-access" className="font-semibold text-[#1755B8] hover:underline">
                  Shield Design-Partner Early Access &rarr;
                </Link>
              </li>
              <li>
                <Link href="/trust/disclosure" className="font-semibold text-[#1755B8] hover:underline">
                  Report a Security Vulnerability &rarr;
                </Link>
              </li>
            </ul>
          </div>

          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-base font-bold text-[#091426]">Safe Handling Reminder</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Please do not submit passwords, API tokens, customer PII, or vulnerability
              evidence through public web forms.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
