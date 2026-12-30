import { pageMeta } from "@/lib/page-meta";
import { Alert } from "@cyfra/ui";
import { PageHeader } from "@/components/PageShell";

export const metadata = pageMeta({
  title: "Subprocessors | CYFRA Trust",
  description: "Transparent subprocessor disclosure status for CYFRA.",
});

export default function SubprocessorsPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Trust", href: "/trust" },
          { label: "Subprocessors" },
        ]}
        eyebrow="Trust &bull; Pending Vendor Finalisation"
        eyebrowTone="amber"
        title="Subprocessors"
        description="CYFRA will publish its verified list of cloud hosting, database, identity, and email subprocessors here once vendor contracts are executed."
      />
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <Alert tone="info" title="No unverified vendor claims">
          In accordance with our transparency policy, subprocessors and hosting regions are
          published only after formal procurement and DPA execution.
        </Alert>
      </section>
    </div>
  );
}
