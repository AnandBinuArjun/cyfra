import Image from "next/image";
import { pageMeta } from "@/lib/page-meta";
import Link from "next/link";
import { StatusChip } from "@cyfra/ui";
import { PageHeader } from "@/components/PageShell";
import { CORE_PRODUCTS, SUITE_MODULES } from "@/lib/products-catalog";

export const metadata = pageMeta({
  title: "Software & Platforms | CYFRA",
  description:
    "Explore cybersecurity software and platforms built by CYFRA: Aegis, ForensicNexus, IdentitySentinel, Cybertrace, NexusOS, CloudSentinel, and our extended security suite.",
});

export default function ProductsPage() {
  return (
    <div className="bg-white">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        eyebrow="CYFRA Software &amp; Platforms"
        eyebrowTone="blue"
        title="Purpose-built cybersecurity software and platforms"
        description="Explore project workflows and the problems they address. Commercial availability and pilot dates are unconfirmed."
        actions={
          <Link
            href="#catalogue"
            className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#960E2B]"
          >
            Browse projects
          </Link>
        }
      />

      {/* Core 6 Platforms */}
      <section id="catalogue" className="border-b border-[#E2E8F0] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#B51235]">
              CYFRA Technologies · Project previews
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#091426] sm:text-3xl">
              Security, forensics, identity, and multi-cloud posture
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {CORE_PRODUCTS.map((product) => (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-[14px] border border-[#E2E8F0] bg-white shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="flex h-52 items-center justify-center bg-[#091426] p-4">
                  <Image
                    width={600}
                    height={420}
                    src={product.image}
                    alt={`${product.name} — ${product.tagline}`}
                    className="max-h-44 w-auto object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <StatusChip tone="blue">{product.category}</StatusChip>
                    <h3 className="mt-3 text-xl font-bold text-[#091426]">{product.name}</h3>
                    <p className="mt-1 font-mono text-xs font-semibold text-[#1755B8]">
                      {product.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      {product.description}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                    <Link
                      href={`/products/${product.id}`}
                      className="text-sm font-semibold text-[#B51235] hover:underline"
                    >
                      Explore {product.name} &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Extended Suite Banner & Modules */}
      <section className="bg-[#F5F7FA] py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1755B8]">
              Research and development
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#091426] sm:text-3xl">
              Simulation ranges, threat intelligence, secrets, and on-premise SIEM
            </h2>
          </div>

          <div className="mt-8 overflow-hidden rounded-[14px] border border-[#E2E8F0] bg-[#091426] p-3 shadow-sm">
            <Image
              width={1280}
              height={720}
              src="/images/products/cyfra-suite-banner.jpg"
              alt="CYFRA extended software suite including Cyber-RANGE Enterprise, AIPT-RF, ThreatIntel, Local AI SIEM, SecureVault, and CivicShield"
              className="h-auto w-full rounded-[10px] object-contain"
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SUITE_MODULES.map((mod) => (
              <div key={mod.name} className="rounded-[12px] border border-[#E2E8F0] bg-white p-6">
                <h3 className="text-lg font-bold text-[#091426]">{mod.name}</h3>
                <p className="mt-1 font-mono text-xs font-semibold text-[#1755B8]">{mod.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{mod.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
