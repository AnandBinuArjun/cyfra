import { Report } from "@/components/Report";
import { pageMeta } from "@/lib/page-meta";
import { GuardEnquiryForm } from "@/components/LeadForms";
import { PageHeader } from "@/components/PageShell";

export const metadata = pageMeta({
  title: "Web Application VAPT | CYFRA Guard",
  description:
    "Scoped web application and API vulnerability assessment and penetration testing with evidence-backed reporting and retest.",
});

export default function WebAppVaptPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guard", href: "/guard" },
          { label: "Web Application VAPT" },
        ]}
        eyebrow="Guard Package"
        eyebrowTone="crimson"
        title="Web Application &amp; API VAPT"
        description="Structured, manual-first security testing for SaaS platforms, customer portals, and backend APIs prior to enterprise buyer reviews or compliance audits."
      />

      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-8 lg:col-span-7">
          <div>
            <h2 className="text-xl font-bold text-[#091426]">Scope &amp; Coverage</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
              <li>Authentication, session handling, MFA flows, and password reset paths</li>
              <li>
                Broken object-level and role-based access control (IDOR / privilege escalation)
              </li>
              <li>Injection, SSRF, XSS, CSRF, file upload handling, and business-logic flaws</li>
              <li>HTTP security headers, CORS policy, and API rate-limit resilience</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#091426]">Deliverables &amp; Retest</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
              <li>Executive summary for leadership and auditors</li>
              <li>
                Technical findings with reproduction steps, evidence, and remediation guidance
              </li>
              <li>One scoped verification retest window after fixes are deployed</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#091426]">Exclusions &amp; Prerequisites</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Denial-of-service stress testing, social engineering, and out-of-scope third-party
              SaaS providers are excluded by default. Written authorisation, staging or agreed
              production test accounts, and rules of engagement are required prior to kickoff.
            </p>
          </div>
          <Report service="web-app-vapt" />
          <p>
            We agree delivery dates after reviewing the scope, access requirements and your release
            or audit window.
          </p>
        </div>

        <div className="rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-6 sm:p-8 lg:col-span-5">
          <h2 className="text-lg font-bold text-[#091426]">Request a VAPT Scope Review</h2>
          <p className="mt-1 mb-6 text-sm text-[#475569]">
            Share your application count and timeline. Do not include credentials here.
          </p>
          <GuardEnquiryForm defaultInterest="web-app-vapt" />
        </div>
      </section>
    </div>
  );
}
