import type { Metadata } from "next";
import { PageHeader } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Terms of Use | CYFRA",
  description:
    "Website terms of use and service disclaimers for CYFRA Phase 1 public website.",
};

export default function TermsPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Legal" },
          { label: "Terms of Use" },
        ]}
        eyebrow="Legal &bull; Draft for Review"
        eyebrowTone="neutral"
        title="Terms of Use"
        description="Governing use of the CYFRA public website. Commercial engagements, Academy enrolment, and Shield SaaS subscriptions are governed by separate signed agreements."
      />

      <section className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-xl font-bold text-[#091426]">1. Informational Scope</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            Content on this site describes CYFRA Guard services, Academy waitlist programs,
            and planned Shield capabilities. Nothing on this site constitutes legal advice,
            certification, or a binding service commitment until a formal Statement of Work
            or Rules of Engagement is executed.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#091426]">2. Acceptable Use</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            You agree not to disrupt, scrape abusively, or submit credentials, malware, or
            unauthorised third-party data through public forms.
          </p>
        </div>
      </section>
    </div>
  );
}
