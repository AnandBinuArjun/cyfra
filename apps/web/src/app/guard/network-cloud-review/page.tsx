import { Report } from "@/components/Report";
import { pageMeta } from "@/lib/page-meta";
import { GuardEnquiryForm } from "@/components/LeadForms";
import { PageHeader } from "@/components/PageShell";

export const metadata = pageMeta({
  title: "Network & Cloud Review | CYFRA Guard",
  description:
    "Architecture, IAM, network segmentation, and perimeter configuration review for cloud and hybrid SME infrastructure.",
});

export default function NetworkCloudReviewPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guard", href: "/guard" },
          { label: "Network & Cloud Review" },
        ]}
        eyebrow="Guard Package"
        eyebrowTone="crimson"
        title="Network &amp; Cloud Configuration Review"
        description="Identify privilege sprawl, exposed services, storage misconfigurations, and weak network boundaries across your cloud accounts and office/production perimeters."
      />

      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-8 lg:col-span-7">
          <div>
            <h2 className="text-xl font-bold text-[#091426]">What We Review</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
              <li>
                Identity &amp; Access Management (IAM) roles, MFA enforcement, and service accounts
              </li>
              <li>VPC/subnet segmentation, security groups, and public ingress exposure</li>
              <li>Object storage bucket policies, encryption settings, and backup isolation</li>
              <li>Audit logging, alerting coverage, and secrets management practices</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#091426]">Prerequisites &amp; Authorisation</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Requires read-only audit access or architecture walkthroughs under signed NDA and
              rules of engagement. Active exploitation is out of scope unless explicitly authorised
              in writing.
            </p>
          </div>
          <Report service="network-cloud-review" />
          <p>
            We agree delivery dates after reviewing the scope, access requirements and your release
            or audit window.
          </p>
        </div>

        <div className="rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-6 sm:p-8 lg:col-span-5">
          <h2 className="text-lg font-bold text-[#091426]">Request a Cloud Review Scope</h2>
          <p className="mt-1 mb-6 text-sm text-[#475569]">
            Outline your cloud provider(s) and account count.
          </p>
          <GuardEnquiryForm defaultInterest="network-cloud-review" />
        </div>
      </section>
    </div>
  );
}
