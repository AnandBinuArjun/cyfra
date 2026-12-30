import { apiOrigin } from "@/lib/intake";
import { CORE_PRODUCTS } from "@/lib/products-catalog";
import { pageMeta } from "@/lib/page-meta";
import Link from "next/link";
import { GuardEnquiryForm } from "@/components/LeadForms";
import { PageHeader } from "@/components/PageShell";

export const metadata = pageMeta({
  title: "Contact Sales | CYFRA",
  description:
    "Submit a scoped security enquiry for CYFRA Guard, or navigate to Academy waitlist and Shield early access.",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const connected = !!apiOrigin();
  const { product } = await searchParams;
  const selected = CORE_PRODUCTS.find((p) => p.id === product);
  return (
    <div className="bg-white">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact CYFRA"
        eyebrowTone="crimson"
        title={selected ? "Discuss " + selected.name : "Speak with a security practitioner"}
        description={
          connected
            ? "Tell us what you need reviewed and when. We will agree the scope with you before any work begins."
            : "Plan a review or product discussion. Online submissions are paused while the service is in preview."
        }
      />

      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-16">
        <div className="space-y-8 lg:col-span-5">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1755B8]">
              What to Expect
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#091426]">How we review your enquiry</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#475569]">
              <li>
                &bull; Review of your application count, cloud footprint, or readiness timeline
              </li>
              <li>
                &bull; Clear scope boundaries, exclusions, and Rules of Engagement before kickoff
              </li>
              <li>&bull; Separate optional marketing consent — never required to enquire</li>
            </ul>
          </div>

          <div className="border-t border-[#E2E8F0] pt-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#091426]">
              Other requests
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/academy/workshops"
                  className="font-semibold text-[#1755B8] hover:underline"
                >
                  Academy Pilot Waitlist &rarr;
                </Link>
              </li>
              <li>
                <Link
                  href="/shield/early-access"
                  className="font-semibold text-[#1755B8] hover:underline"
                >
                  Shield Design-Partner Early Access &rarr;
                </Link>
              </li>
              <li>
                <Link
                  href="/trust/disclosure"
                  className="font-semibold text-[#1755B8] hover:underline"
                >
                  Vulnerability Disclosure &rarr;
                </Link>
              </li>
            </ul>
          </div>

          <div className="rounded-[10px] border border-[#E2E8F0] bg-[#F6F8FB] p-5">
            <h3 className="text-sm font-bold text-[#091426]">Safe Handling Reminder</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
              Do not submit passwords, API tokens, customer PII, or confidential vulnerability
              evidence through public web forms.
            </p>
          </div>
        </div>

        <div className="rounded-[12px] border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7 max-lg:row-start-1">
          <h2 className="text-xl font-bold text-[#091426]">
            {connected ? "Scoped enquiry" : "Your draft"}
          </h2>
          <p className="mt-1 mb-6 text-sm text-[#475569]">
            {connected
              ? "Keep the reference shown after submission."
              : "No email address or account is needed."}
          </p>
          <GuardEnquiryForm
            key={selected?.id}
            product={selected?.name}
            defaultInterest={selected ? "general-advisory" : "web-app-vapt"}
          />
        </div>
      </section>
    </div>
  );
}
