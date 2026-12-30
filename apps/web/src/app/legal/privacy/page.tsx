import { pageMeta } from "@/lib/page-meta";
import { PageHeader } from "@/components/PageShell";

export const metadata = pageMeta({
  title: "Privacy Notice | CYFRA",
  description:
    "How CYFRA collects, uses, retains, and protects personal data submitted through public forms.",
});

export default function PrivacyPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Legal" },
          { label: "Privacy Notice" },
        ]}
        eyebrow="Privacy Notice &bull; Version 2026-12"
        eyebrowTone="neutral"
        title="Privacy Notice"
        description="This draft privacy notice covers public website enquiries, Academy waitlist registrations, and Shield early-access applications. Legal entity and grievance officer details are pending final founder review."
      />

      <section className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-xl font-bold text-[#091426]">1. Data We Collect</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            When you submit a Guard enquiry, Academy waitlist form, or Shield early-access
            application, we collect your name, business email, organisation, optional role, and
            scope summary, along with your privacy acknowledgement version and optional marketing
            consent flag.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#091426]">
            2. Purpose &amp; Separate Marketing Consent
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            Your submission is used strictly to respond to your enquiry or waitlist request.
            Marketing communications are optional, recorded separately, and never required to submit
            a service enquiry.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#091426]">3. Retention, Access &amp; Deletion</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            Authorised administrators can update or delete lead records upon verified request.
            Retention periods, hosting region, and grievance officer contact details will be
            finalised after legal review prior to public launch.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold">4. Browser preferences and drafts</h2>
          <p className="mt-2">
            Choosing light or dark mode sets a first-party cyfra-theme cookie for one year. Clear it
            in your browser to reset the preference. Local drafts and planning tools run on your
            device. Downloaded copies remain there until you remove them.
          </p>
        </div>
      </section>
    </div>
  );
}
