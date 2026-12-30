import { pageMeta } from "@/lib/page-meta";
import { PageHeader } from "@/components/PageShell";

export const metadata = pageMeta({
  title: "Security Architecture | CYFRA Trust",
  description: "Overview of CYFRA's tenant isolation, RLS, upload quarantine, and SSRF controls.",
});

export default function TrustSecurityPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Trust", href: "/trust" },
          { label: "Security Architecture" },
        ]}
        eyebrow="Engineering Controls"
        eyebrowTone="navy"
        title="Security Architecture"
        description="Key technical safeguards across CYFRA's public web, API, and Shield compliance workspace."
      />
      <section className="mx-auto max-w-[1440px] grid grid-cols-1 gap-6 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8">
        <div className="rounded-[12px] border border-[#E2E8F0] p-6">
          <h2 className="text-lg font-bold text-[#091426]">Tenant Isolation &amp; RLS</h2>
          <p className="mt-2 text-sm text-[#475569]">
            Shield enforces membership verification, composite tenant foreign keys, and PostgreSQL
            Row-Level Security (`FORCE ROW LEVEL SECURITY`) on tenant tables.
          </p>
        </div>
        <div className="rounded-[12px] border border-[#E2E8F0] p-6">
          <h2 className="text-lg font-bold text-[#091426]">Upload Quarantine &amp; SSRF Guards</h2>
          <p className="mt-2 text-sm text-[#475569]">
            Evidence uploads are MIME-restricted, checksummed, and quarantined without execution.
            Domain scans require ownership verification and block private/metadata IPs.
          </p>
        </div>
      </section>
    </div>
  );
}
