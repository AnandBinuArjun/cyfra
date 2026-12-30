import { pageMeta } from "@/lib/page-meta";
import { AcademyWaitlistForm } from "@/components/LeadForms";
import { PageHeader } from "@/components/PageShell";

export const metadata = pageMeta({
  title: "Workshops & Waitlist | CYFRA Academy",
  description:
    "Join the CYFRA Academy pilot waitlist for the two-day security workshop or six-week practitioner cohort.",
});

export default function AcademyWorkshopsPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Academy", href: "/academy" },
          { label: "Workshops & Waitlist" },
        ]}
        eyebrow="Pilot Waitlist"
        eyebrowTone="blue"
        title="Workshops &amp; Practitioner Cohort Waitlist"
        description="Register your interest for upcoming pilot cohorts. Dates, fees, prerequisites, and refund policies will be shared for explicit confirmation prior to enrolment."
      />

      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-6">
          <div className="report">
            <p className="kicker">Proposed syllabus</p>
            <h2>Two-day workshop</h2>
            <p>
              Day one covers authentication and access decisions. On day two, practise documenting a
              defect and reviewing a fix in a training application.
            </p>
            <h2>Six-week cohort</h2>
            <p>
              Start with system boundaries and identity. Review application and cloud controls in
              weeks three and four. Finish with an evidence portfolio and a peer-reviewed
              remediation plan.
            </p>
          </div>
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">Prerequisites &amp; Lab Safety</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
              <li>Basic familiarity with HTTP, Linux command line, or web development</li>
              <li>All exercises run inside isolated, resource-capped, authorised lab targets</li>
              <li>Strict acceptable-use rules prohibit testing external or unauthorised systems</li>
            </ul>
          </div>

          <div className="rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-6">
            <h2 className="text-lg font-bold text-[#091426]">Transparent Outcomes</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              CYFRA Academy does not promise guaranteed job placement or regulatory accreditation.
              Certificates, when issued, will be verifiable via opaque public IDs with minimal
              personal data.
            </p>
          </div>
        </div>

        <div className="rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-6 sm:p-8 lg:col-span-6">
          <h2 className="text-lg font-bold text-[#091426]">Join the Pilot Waitlist</h2>
          <p className="mt-1 mb-6 text-sm text-[#475569]">
            Minimal contact details only. No payment is collected.
          </p>
          <AcademyWaitlistForm />
        </div>
      </section>
    </div>
  );
}
