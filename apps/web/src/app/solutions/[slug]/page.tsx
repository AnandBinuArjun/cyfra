import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageShell";
import { SOLUTIONS } from "@/lib/phase2-content";

export function generateStaticParams() {
  return Object.keys(SOLUTIONS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = SOLUTIONS[slug];
  if (!item) return { title: "Solution Not Found" };
  return { title: `${item.name} | CYFRA`, description: item.summary };
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = SOLUTIONS[slug];
  if (!item) notFound();

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }, { label: item.name }]}
        eyebrow="CYFRA Solution"
        eyebrowTone="blue"
        title={item.headline}
        description={item.summary}
      />
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-[#091426]">Deliverables</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[#475569]">
          {item.deliverables.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#960E2B]"
          >
            Speak to an expert
          </Link>
        </div>
      </section>
    </div>
  );
}
