import { pageMeta } from "@/lib/page-meta";
import Link from "next/link";
import { Alert } from "@cyfra/ui";
import { PageHeader } from "@/components/PageShell";

export const metadata = pageMeta({
  title: "Exposure & Perimeter Checklist | CYFRA Tools",
  description:
    "Authorised perimeter exposure checklist and DNS ownership verification prerequisites for CYFRA Shield.",
});

const CHECKS = [
  "Verify SPF, DKIM, and DMARC records on your primary business domain.",
  "Confirm TLS 1.2+ enforcement, HSTS, X-Frame-Options, and Content-Security-Policy headers.",
  "Ensure staging, admin, and database endpoints are not exposed to public internet indexing.",
  "Complete DNS TXT ownership verification in CYFRA Shield before requesting any passive scan.",
];

export default function ExposureToolPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Tools" },
          { label: "Exposure Checklist" },
        ]}
        eyebrow="Authorised Scope Only"
        eyebrowTone="crimson"
        title="Perimeter &amp; Exposure Readiness"
        description="A practical pre-audit checklist for external attack surface hygiene. Active external scanning is never performed without verified domain ownership and written authorisation."
      />
      <section className="mx-auto max-w-4xl space-y-6 px-4 py-14 sm:px-6 lg:px-8">
        <Alert tone="warning" title="No unauthenticated public scanning">
          CYFRA does not provide arbitrary public target scanning. Verified-domain passive checks
          run only inside authenticated CYFRA Shield organisations after DNS TXT ownership
          verification.
        </Alert>
        <div className="rounded-[12px] border border-[#E2E8F0] bg-white p-6">
          <h2 className="text-lg font-bold text-[#091426]">Baseline Perimeter Checks</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm text-[#475569]">
            {CHECKS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/guard/network-cloud-review"
            className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#960E2B]"
          >
            Request Cloud &amp; Perimeter Review
          </Link>
          <Link
            href="/shield/early-access"
            className="inline-flex min-h-[44px] items-center rounded-[10px] border border-[#CBD5E1] px-5 py-2.5 text-sm font-semibold text-[#091426] hover:bg-[#F5F7FA]"
          >
            Apply for Shield Early Access
          </Link>
        </div>
      </section>
    </div>
  );
}
