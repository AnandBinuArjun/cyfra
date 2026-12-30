import Link from "next/link";
import { PageHeader } from "@/components/PageShell";
import { pageMeta } from "@/lib/page-meta";
export const metadata = pageMeta({
  title: "CYFRA Shield | Pricing enquiries",
  description:
    "Discuss control coverage, evidence and reporting needs for a future CYFRA Shield pilot.",
});
export default function Pricing() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Shield", href: "/shield" },
          { label: "Pricing" },
        ]}
        eyebrow="Design partner programme"
        title="Plan a Shield pilot"
        description="Pricing is under review. No subscription or payment is required to express interest."
      />
      <section className="frame practice">
        <h2>What would your pilot cover?</h2>
        <p className="deck">
          Estimate how many people will collect evidence, which frameworks you track and who needs
          to review the results. Include these details in your early access request.
        </p>
        <div className="actions">
          <Link href="/shield/early-access">Discuss pilot requirements →</Link>
        </div>
      </section>
    </>
  );
}
