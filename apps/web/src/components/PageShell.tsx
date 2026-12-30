import { SITE_URL } from "@/lib/site-config";
import { SectionArt } from "./SectionArt";
import React from "react";
import Link from "next/link";
import { Breadcrumb, type BreadcrumbItem, StatusChip, type StatusTone } from "@cyfra/ui";

export interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  eyebrowTone?: StatusTone;
  title: string;
  description: string;
  actions?: React.ReactNode;
}

export function PageHeader({
  breadcrumbs,
  eyebrow,
  eyebrowTone = "neutral",
  title,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <section className="section-header relative overflow-hidden border-b border-[#E2E8F0] bg-[#F5F7FA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: breadcrumbs
              .filter((b, i) => b.href || i === breadcrumbs.length - 1)
              .map((b, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: b.label,
                item: b.href ? new URL(b.href, SITE_URL).href : undefined,
              })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      {eyebrow === "Guard Package" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: title,
              description,
              provider: { "@type": "Organization", name: "CYFRA" },
            }).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="relative mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-16 lg:py-16">
        <SectionArt education={eyebrow.includes("Academy")} />
        <Breadcrumb
          items={breadcrumbs}
          renderLink={(item, className) => (
            <Link href={item.href ?? "/"} className={className}>
              {item.label}
            </Link>
          )}
        />
        <div className="section-copy mt-6 max-w-3xl">
          <StatusChip tone={eyebrowTone}>{eyebrow}</StatusChip>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#091426] sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">{description}</p>
          {actions ? <div className="mt-8 flex flex-wrap gap-4">{actions}</div> : null}
        </div>
      </div>
    </section>
  );
}
