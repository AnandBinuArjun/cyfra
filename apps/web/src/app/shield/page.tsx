import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@cyfra/ui";
import { PageHeader } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "CYFRA Shield | Planned Compliance & Posture Tracker",
  description:
    "India-first compliance and security posture tracker for SMEs (planned Phase 2 MVP). Apply for design-partner discovery.",
};

export default function ShieldPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Shield" }]}
        eyebrow="CYFRA Shield &bull; Planned (Discovery)"
        eyebrowTone="navy"
        title="Compliance &amp; posture tracking built for Indian SMEs"
        description="CYFRA Shield is an upcoming SaaS workspace for managing assets, ISO 27001 and DPDP readiness controls, evidence expiry, tasks, and risk registers."
        actions={
          <Link
            href="/shield/early-access"
            className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#960E2B]"
          >
            Apply for design-partner access
          </Link>
        }
      />

      <section className="mx-auto max-w-[1440px] space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        <Alert tone="info" title="Development status: Pre-release discovery">
          CYFRA Shield is not yet a live SaaS product. We are onboarding 3–5 design partners
          to validate workflows before Phase 2 MVP development, independent penetration
          testing, and general availability.
        </Alert>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">Control &amp; Evidence Tracking</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Track control statuses (not assessed, gap, in progress, implemented, N/A with
              justification) alongside evidence ownership and review dates.
            </p>
          </div>
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">Risk Register &amp; Coverage</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Separate readiness score from assessment coverage so teams see real progress
              without implying automated certification.
            </p>
          </div>
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">Tenant-Isolated Architecture</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Designed with PostgreSQL Row-Level Security, composite tenant foreign keys,
              quarantined evidence uploads, and MFA-protected access.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
