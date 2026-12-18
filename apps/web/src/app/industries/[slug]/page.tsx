import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageShell";
import { INDUSTRIES } from "@/lib/phase2-content";

export function generateStaticParams() {
  return Object.keys(INDUSTRIES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = INDUSTRIES[slug];
  if (!item) return { title: "Industry Not Found" };
  return { title: `${item.name} Security | CYFRA`, description: item.summary };
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = INDUSTRIES[slug];
  if (!item) notFound();

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries" }, { label: item.name }]}
        eyebrow={`Sector Focus \u2022 ${item.name}`}
        eyebrowTone="crimson"
        title={item.headline}
        description={item.summary}
      />
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-[#091426]">Key Security Priorities</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[#475569]">
          {item.priorities.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#960E2B]"
          >
            Scope an assessment
          </Link>
        </div>
      </section>
    </div>
  );
}
