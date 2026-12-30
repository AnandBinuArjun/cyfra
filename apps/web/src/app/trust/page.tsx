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
        title="CYFRA Trust Centre"
        description="Review how we handle enquiry data, separate systems and receive security reports."
      />

      <section className="mx-auto max-w-[1440px] space-y-8 px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">
              Data Minimisation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Our forms collect only business contact and scoping details. We
              never request passwords, keys, or confidential evidence on public
              forms.
            </p>
            <Link className="more" href="/legal/privacy">
              Privacy notice →
            </Link>
          </div>
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">
              Boundary Isolation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              The public website, lead API, future Shield multi-tenant SaaS, and
              Academy lab environments are designed as separate security
              boundaries.
            </p>
            <Link className="more" href="/trust/security">
              Security practices →
            </Link>
          </div>
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">
              Service providers
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Check which services may process enquiry details before sending a
              request.
            </p>
            <Link className="more" href="/trust/subprocessors">
              Service provider register →
            </Link>
          </div>
        </div>

        <div className="rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-6">
          <h2 className="text-base font-bold text-[#091426]">
            Vulnerability Disclosure
          </h2>
          <p className="mt-2 text-sm text-[#475569]">
            Found a security issue on a CYFRA public property? Review our
            disclosure scope and reporting guidelines before testing.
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
