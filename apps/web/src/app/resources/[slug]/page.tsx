import { pageMeta } from "@/lib/page-meta";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageShell";
import { RESOURCE_ARTICLES } from "@/lib/phase2-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = RESOURCE_ARTICLES[slug];
  if (!article) return { title: "Guide Not Found" };
  return pageMeta({ title: `${article.title} | CYFRA`, description: article.summary });
}

export default async function ResourceArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = RESOURCE_ARTICLES[slug];
  if (!article) notFound();

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.summary,
            author: { "@type": "Organization", name: article.author },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: article.tag },
        ]}
        eyebrow={`${article.tag} \u2022 Reviewed ${article.reviewed}`}
        eyebrowTone="blue"
        title={article.title}
        description={article.summary}
      />
      <article className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs font-mono text-[#475569]">Author: {article.author}</p>
        {article.sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="text-xl font-bold text-[#091426]">{sec.heading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">{sec.body}</p>
          </section>
        ))}
        <div className="rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-6">
          <h3 className="text-sm font-bold text-[#091426]">Official References</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[#475569]">
            {article.citations.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <Link
          href="/resources"
          className="inline-block text-sm font-semibold text-[#1755B8] hover:underline"
        >
          &larr; Back to all resources
        </Link>
      </article>
    </div>
  );
}
