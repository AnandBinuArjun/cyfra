import { pageMeta } from "@/lib/page-meta";
import Link from "next/link";
import { PageHeader } from "@/components/PageShell";

export const metadata = pageMeta({
  title: "Trust & Security | CYFRA",
  description:
    "CYFRA security principles, data minimisation, boundary isolation, and honest disclosure of available services.",
});

export default function TrustPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Trust" }]}
        eyebrow="Trust & Security"
        eyebrowTone="navy"
        title="How CYFRA approaches security, privacy, and transparency"
        description="We publish only verifiable facts about our controls and clearly label planned capabilities."
      />

      <section className="mx-auto max-w-[1440px] space-y-8 px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">Data Minimisation</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              public forms collect only business contact and scoping details. We never request
              passwords, keys, or confidential evidence on public forms.
            </p>
          </div>
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">Boundary Isolation</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              The public website, lead API, future Shield multi-tenant SaaS, and Academy lab
              environments are designed as separate security boundaries.
            </p>
          </div>
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">No Fabricated Claims</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              CYFRA does not display unverified certification marks, client logos, or CERT-In
              empanelment claims. Subprocessor and security status pages publish in later phases
              once vendor contracts are finalised.
            </p>
          </div>
        </div>

        <div className="rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-6">
          <h2 className="text-base font-bold text-[#091426]">Vulnerability Disclosure</h2>
          <p className="mt-2 text-sm text-[#475569]">
            Found a security issue on a CYFRA public property? Review our disclosure scope and
            reporting guidelines before testing.
          </p>
          <Link
            href="/trust/disclosure"
            className="mt-3 inline-block text-sm font-semibold text-[#1755B8] hover:underline"
          >
            Read Vulnerability Disclosure Policy &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
