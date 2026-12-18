import type { Metadata } from "next";
import { Alert } from "@cyfra/ui";
import { PageHeader } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Vulnerability Disclosure | CYFRA Trust",
  description:
    "Responsible vulnerability disclosure instructions and scope boundaries for CYFRA public properties.",
};

export default function DisclosurePage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Trust", href: "/trust" },
          { label: "Vulnerability Disclosure" },
        ]}
        eyebrow="Security Disclosure"
        eyebrowTone="crimson"
        title="Vulnerability Disclosure Policy"
        description="We welcome responsible reports from security researchers regarding vulnerabilities in CYFRA's public web properties."
      />

      <section className="mx-auto max-w-[1440px] space-y-8 px-4 py-14 sm:px-6 lg:px-8">
        <Alert tone="warning" title="Authorised Scope &amp; Prohibited Actions">
          Do not perform denial-of-service testing, automated high-volume scanning, social
          engineering, physical testing, or access/modify data belonging to other users.
        </Alert>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">How to Report</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Send a clear technical description, reproduction steps, and affected URL to{" "}
              <span className="font-mono font-semibold text-[#091426]">
                security@cyfra.abarjun.online
              </span>
              .
            </p>
            <p className="mt-3 font-mono text-xs text-[#475569]">
              Status: Domain cyfra.abarjun.online selected; ensure MX/SPF/DKIM/DMARC and
              mailbox routing are active before public launch.
            </p>
          </div>

          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <h2 className="text-lg font-bold text-[#091426]">What to Include</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[#475569]">
              <li>Affected endpoint or route and HTTP request/response summary</li>
              <li>Minimal proof-of-concept without exfiltrating data</li>
              <li>Your preferred contact for remediation updates</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
