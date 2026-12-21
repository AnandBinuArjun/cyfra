import type { Metadata } from "next";
import Link from "next/link";
import { StatusChip } from "@cyfra/ui";
import {
  EcosystemShowcase,
  GuardServicesShowcase,
  IndustryShowcase,
  ShieldProductShowcase,
} from "@/components/HomeInteractiveSections";
import { RESOURCE_ARTICLES } from "@/lib/phase2-content";
import { CORE_PRODUCTS } from "@/lib/products-catalog";

export const metadata: Metadata = {
  title: "CYFRA | Cybersecurity. Engineered for resilience.",
  description:
    "CYFRA helps organisations identify security risks, strengthen compliance and develop cybersecurity capabilities through professional services, technology and education.",
};

const METHODOLOGY_STAGES = [
  { num: "01", title: "Discovery", desc: "Business context & system inventory." },
  { num: "02", title: "Scope Definition", desc: "Targets, exclusions & Rules of Engagement." },
  { num: "03", title: "Assessment", desc: "Manual + structured practitioner testing." },
  { num: "04", title: "Validation", desc: "Peer QA & false-positive elimination." },
  { num: "05", title: "Reporting", desc: "Executive & technical evidence report." },
  { num: "06", title: "Remediation", desc: "Developer guidance on root causes." },
  { num: "07", title: "Retesting", desc: "Scoped verification of deployed fixes." },
];

export default function HomePage() {
  const articles = Object.values(RESOURCE_ARTICLES);
  const featuredArticle = articles[0]!;
  const supportingArticles = articles.slice(1);

  return (
    <div className="bg-white">
      {/* 09. Signature Split-Layout Hero (54% / 46%) */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:px-16 lg:py-24">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1755B8]">
              ENTERPRISE CYBERSECURITY
            </p>
            <h1 className="mt-4 font-bold tracking-tight text-[#091426]">
              Cybersecurity.
              <br />
              Engineered for{" "}
              <span className="text-[#B51235]">resilience.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              CYFRA helps organisations identify security risks, strengthen compliance
              and develop cybersecurity capabilities through professional services,
              technology and education.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[6px] bg-[#B51235] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#94102C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B51235]"
              >
                Speak to an Expert
              </Link>
              <Link
                href="/guard"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[6px] border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-semibold text-[#091426] transition-colors duration-150 hover:border-[#091426] hover:bg-[#F6F8FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8]"
              >
                Explore Our Solutions
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E2E8F0] pt-5 text-xs font-semibold text-[#475569]">
              <Link href="/guard" className="hover:text-[#B51235] hover:underline">
                01. CYFRA Guard &rarr;
              </Link>
              <Link href="/shield" className="hover:text-[#1755B8] hover:underline">
                02. CYFRA Shield &rarr;
              </Link>
              <Link href="/academy" className="hover:text-[#091426] hover:underline">
                03. CYFRA Academy &rarr;
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[16px] bg-white">
              <img
                src="/images/hero-sculpture.jpg"
                alt="Three-dimensional interlocking architectural cybersecurity sculpture in optical glass, matte white ceramic, royal blue, and crimson"
                className="h-auto w-full object-contain brightness-[1.03] contrast-[1.02] mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 10. Business Credibility & Framework Focus */}
      <section className="border-b border-[#E2E8F0] bg-[#F6F8FB] py-10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs font-bold uppercase tracking-wider text-[#091426]">
              <span>Application Security</span>
              <span>Cloud Security</span>
              <span>Risk Management</span>
              <span>Compliance Readiness</span>
              <span>Security Education</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {["ISO 27001 Readiness", "OWASP ASVS", "NIST CSF", "DPDP Readiness"].map(
                (fw) => (
                  <span
                    key={fw}
                    className="rounded-[6px] border border-[#E2E8F0] bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#475569]"
                  >
                    {fw}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Interactive CYFRA Ecosystem */}
      <section className="border-b border-[#E2E8F0] bg-white py-16 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1755B8]">
              Integrated Ecosystem
            </p>
            <h2 className="mt-3 text-[#091426]">
              One ecosystem. Three specialised capabilities.
            </h2>
          </div>
          <div className="mt-10">
            <EcosystemShowcase />
          </div>
        </div>
      </section>

      {/* 12. Midnight Navy CYFRA Guard Services */}
      <section className="border-b border-[#1E293B] bg-[#091426] py-16 text-white lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <GuardServicesShowcase />
        </div>
      </section>

      {/* 13. CYFRA Shield Product Showcase */}
      <section className="border-b border-[#E2E8F0] bg-[#F6F8FB] py-16 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1755B8]">
              CYFRA Shield
            </p>
            <h2 className="mt-3 text-[#091426]">
              Security and compliance. One clear view.
            </h2>
          </div>
          <div className="mt-10">
            <ShieldProductShowcase />
          </div>
        </div>
      </section>

      {/* 14. CYFRA Academy Section */}
      <section className="border-b border-[#E2E8F0] bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-5">
            <StatusChip tone="blue">CYFRA Academy &bull; Pilot Waitlist</StatusChip>
            <h2 className="mt-4 text-[#091426]">
              Develop the skills to protect what matters.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Practical, lab-first security training built for developers, IT teams, and
              practitioners in isolated, disposable lab environments.
            </p>
            <div className="mt-6">
              <Link
                href="/academy/workshops"
                className="inline-flex min-h-[44px] items-center rounded-[6px] bg-[#1755B8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#12469A]"
              >
                Explore Academy Waitlist
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-[10px] border border-[#BFDBFE] bg-[#EEF4FF] p-6">
              <p className="font-mono text-xs font-bold text-[#1755B8]">WORKSHOP // 2 DAYS</p>
              <h3 className="mt-2 text-lg font-bold text-[#091426]">
                Two-Day Practitioner Security Workshop
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Web risks, authentication pitfalls, and remediation verification in isolated
                labs.
              </p>
              <p className="mt-4 font-mono text-xs text-[#091426]">
                Status: Waitlist open &bull; Dates pending confirmation
              </p>
            </div>

            <div className="rounded-[10px] border border-[#E2E8F0] bg-[#F6F8FB] p-6">
              <p className="font-mono text-xs font-bold text-[#091426]">COHORT // 6 WEEKS</p>
              <h3 className="mt-2 text-lg font-bold text-[#091426]">
                Six-Week Applied Security Cohort
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Multi-week applied security track with mentor reviews and practical capstone.
              </p>
              <p className="mt-4 font-mono text-xs text-[#475569]">
                Status: Pilot waitlist &bull; Hosted LMS in Phase 2
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 15. Interactive Industry Solutions */}
      <section className="border-b border-[#E2E8F0] bg-[#F6F8FB] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#B51235]">
              Industry Solutions
            </p>
            <h2 className="mt-3 text-[#091426]">
              Tailored to your regulatory and buyer reality
            </h2>
          </div>
          <div className="mt-10">
            <IndustryShowcase />
          </div>
        </div>
      </section>

      {/* 16. 7-Stage Security Methodology Timeline */}
      <section className="border-b border-[#E2E8F0] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1755B8]">
                Engagement Lifecycle
              </p>
              <h2 className="mt-2 text-[#091426]">A structured approach to security.</h2>
            </div>
            <Link
              href="/guard/methodology"
              className="text-sm font-semibold text-[#1755B8] hover:underline"
            >
              Full methodology &rarr;
            </Link>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-7">
            {METHODOLOGY_STAGES.map((stage) => (
              <li
                key={stage.num}
                className="rounded-[10px] border border-[#E2E8F0] bg-[#F6F8FB] p-4"
              >
                <p className="font-mono text-xs font-bold text-[#B51235]">{stage.num}</p>
                <h3 className="mt-2 text-sm font-bold text-[#091426]">{stage.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">{stage.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Software & Platforms Built by CYFRA */}
      <section className="border-b border-[#E2E8F0] bg-[#F6F8FB] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1755B8]">
                Built by CYFRA
              </p>
              <h2 className="mt-2 text-[#091426]">Software &amp; Security Platforms</h2>
            </div>
            <Link
              href="/products"
              className="inline-flex min-h-[44px] items-center rounded-[6px] border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#091426] hover:border-[#091426]"
            >
              Explore all 12 platforms &rarr;
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_PRODUCTS.map((product) => (
              <Link
                key={product.id}
                href="/products"
                className="group flex flex-col overflow-hidden rounded-[10px] border border-[#E2E8F0] bg-white transition-shadow duration-200 hover:shadow-md"
              >
                <div className="flex h-44 items-center justify-center bg-[#091426] p-4">
                  <img
                    src={product.image}
                    alt={`${product.name} — ${product.tagline}`}
                    className="max-h-36 w-auto object-contain"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#091426] group-hover:text-[#1755B8]">
                      {product.name}
                    </h3>
                    <span className="font-mono text-[11px] font-semibold text-[#475569]">
                      {product.category}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                    {product.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 17. Asymmetric Resources & Research Magazine Layout + Free Tools */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#B51235]">
                Research &amp; Readiness
              </p>
              <h2 className="mt-2 text-[#091426]">Practitioner guides &amp; tools</h2>
            </div>
            <div className="flex gap-4 text-sm font-semibold">
              <Link href="/tools/readiness" className="text-[#1755B8] hover:underline">
                Readiness tool &rarr;
              </Link>
              <Link href="/resources" className="text-[#091426] hover:underline">
                All resources &rarr;
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <article className="flex flex-col justify-between rounded-[12px] border border-[#E2E8F0] bg-[#F6F8FB] p-8 lg:col-span-7">
              <div>
                <StatusChip tone="blue">{featuredArticle.tag}</StatusChip>
                <h3 className="mt-4 text-2xl font-bold text-[#091426]">
                  {featuredArticle.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#475569]">
                  {featuredArticle.summary}
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-xs">
                <span className="font-mono text-[#475569]">
                  {featuredArticle.author} &bull; Reviewed {featuredArticle.reviewed}
                </span>
                <Link
                  href={`/resources/${featuredArticle.slug}`}
                  className="font-bold text-[#1755B8] hover:underline"
                >
                  Read guide &rarr;
                </Link>
              </div>
            </article>

            <div className="flex flex-col gap-6 lg:col-span-5">
              {supportingArticles.map((art) => (
                <article
                  key={art.slug}
                  className="flex flex-1 flex-col justify-between rounded-[12px] border border-[#E2E8F0] bg-white p-6"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-[#1755B8]">
                      {art.tag}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#091426]">{art.title}</h3>
                    <p className="mt-2 text-sm text-[#475569]">{art.summary}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between pt-3 text-xs">
                    <span className="font-mono text-[#475569]">{art.reviewed}</span>
                    <Link
                      href={`/resources/${art.slug}`}
                      className="font-bold text-[#1755B8] hover:underline"
                    >
                      Read &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
