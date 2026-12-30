import { pageMeta } from "@/lib/page-meta";
import Link from "next/link";
import { PageHeader } from "@/components/PageShell";

export const metadata = pageMeta({
  title: "Careers | CYFRA",
  description: "Practitioner roles and engineering standards at CYFRA.",
});

export default function CareersPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
        eyebrow="Careers"
        eyebrowTone="neutral"
        title="Work with practitioners who value evidence over hype"
        description="We hire carefully for application security, cloud architecture, and compliance engineering."
      />
      <section className="mx-auto max-w-[1440px] space-y-6 px-4 py-14 sm:px-6 lg:px-8">
        <p className="max-w-2xl text-sm leading-relaxed text-[#475569]">
          Open roles are published only when headcount is approved. Reach out via our contact page
          to introduce your work.
        </p>
        <Link href="/contact" className="text-sm font-semibold text-[#1755B8] hover:underline">
          Contact CYFRA &rarr;
        </Link>
      </section>
    </div>
  );
}
