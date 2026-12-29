import type { Metadata } from "next";
import { ShieldScene } from "@/components/ShieldScene";
import Link from "next/link";
import { StatusChip } from "@cyfra/ui";
import { IndustryShowcase, ShieldProductShowcase } from "@/components/HomeInteractiveSections";
import { RESOURCE_ARTICLES } from "@/lib/phase2-content";
import { CORE_PRODUCTS } from "@/lib/products-catalog";

export const metadata: Metadata = {
  title: "CYFRA | Cybersecurity. Engineered for resilience.",
  description:
    "CYFRA helps organisations identify security risks, strengthen compliance and develop cybersecurity capabilities through professional services, technology and education.",
};

const divisions = [
  [
    "Guard",
    "Cybersecurity services",
    "/guard",
    "M12 2 3.5 5v6c0 5 4 9 8.5 11 4.5-2 8.5-6 8.5-11V5L12 2ZM8 12l3 3 5-6",
  ],
  [
    "Shield",
    "Risk & compliance platform",
    "/shield",
    "M12 2 1 8l11 6 11-6-11-6ZM2 12l10 5.5L22 12M2 16l10 5.5L22 16",
  ],
  [
    "Academy",
    "Hands-on security training",
    "/academy",
    "M1 9l11-6 11 6-11 6L1 9Zm4 3v5q7 6 14 0v-5m4-3v7",
  ],
] as const;
const services = [
  [
    "Application security",
    "Find gaps in your web apps and APIs with a scoped penetration test and a retest of deployed fixes.",
    "/guard/web-app-vapt",
  ],
  [
    "Cloud & network security",
    "Review access, network boundaries and exposed services. Get a prioritised plan for hardening your infrastructure.",
    "/guard/network-cloud-review",
  ],
  [
    "ISO 27001 readiness",
    "Identify missing controls, assign risk owners and organise the evidence your auditors will need.",
    "/guard/iso-27001-readiness",
  ],
] as const;

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path transform={down ? "rotate(90 12 12)" : undefined} d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}

const METHODOLOGY_STAGES = [
  { num: "01", title: "Discovery", desc: "Agree on the systems and business risks to review." },
  {
    num: "02",
    title: "Scope Definition",
    desc: "Define boundaries and get written authorisation.",
  },
  { num: "03", title: "Assessment", desc: "Test the agreed systems and document findings." },
  { num: "04", title: "Validation", desc: "Have a second reviewer check each finding." },
  {
    num: "05",
    title: "Reporting",
    desc: "Share priorities with leaders and evidence with engineers.",
  },
  { num: "06", title: "Remediation", desc: "Help engineers address the root cause." },
  { num: "07", title: "Retesting", desc: "Verify the fixes after deployment." },
];

export default function HomePage() {
  const articles = Object.values(RESOURCE_ARTICLES);
  const featuredArticle = articles[0]!;
  const supportingArticles = articles.slice(1);

  return (
    <div className="bg-white">
      <section className="hero">
        <div className="frame intro">
          <div className="message">
            <p className="kicker">Cybersecurity &amp; Software Engineering</p>
            <h1>
              Cybersecurity.
              <br />
              Engineered for
              <br />
              <span>resilience</span>
              <em>.</em>
            </h1>
            <p className="deck">
              We help organisations secure their applications, build reliable software and prepare
              for compliance audits.
            </p>
            <div className="actions">
              <Link href="/contact">
                Talk to an expert <Arrow />
              </Link>
              <Link href="#services">
                Explore services <Arrow down />
              </Link>
            </div>
          </div>
          <ShieldScene />
        </div>
      </section>

      <nav className="divisions" aria-label="CYFRA divisions">
        <div className="frame">
          {divisions.map(([name, description, url, icon]) => (
            <Link href={url} key={name}>
              <span className="badge-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={icon} />
                </svg>
              </span>
              <span>
                <strong>CYFRA {name}</strong>
                {description}
              </span>
              <Arrow />
            </Link>
          ))}
        </div>
      </nav>

      <section id="services" className="frame practice">
        <p className="kicker">Our services</p>
        <h2>What can we help you secure?</h2>
        <div>
          {services.map(([name, copy, url], i) => (
            <Link href={url} key={name}>
              <span>
                0{i + 1} <Arrow />
              </span>
              <h3>{name}</h3>
              <p>{copy}</p>
            </Link>
          ))}
        </div>
        <Link href="/guard/methodology">
          How we assess and verify fixes <Arrow />
        </Link>
      </section>

      {/* 13. CYFRA Shield Product Showcase */}
      <section className="showcase py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1755B8]">
              CYFRA Shield
            </p>
            <h2 className="mt-3 text-[#091426]">
              Track controls, evidence and risk in CYFRA Shield.
            </h2>
          </div>
          <div className="mt-10">
            <ShieldProductShowcase />
          </div>
        </div>
      </section>

      {/* 14. CYFRA Academy Section */}
      <section className="academy border-b border-[#E2E8F0] py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-5">
            <StatusChip tone="blue">CYFRA Academy &bull; Pilot Waitlist</StatusChip>
            <h2 className="mt-4 text-[#091426]">Develop the skills to protect what matters.</h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Practical, lab-first security training built for developers, IT teams, and
              practitioners in isolated, disposable lab environments.
            </p>
            <div className="mt-6">
              <Link
                href="/academy/workshops"
                className="inline-flex min-h-[44px] items-center rounded-[6px] bg-[#1755B8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#12469A]"
              >
                View workshops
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
                Web risks, authentication pitfalls, and remediation verification in isolated labs.
              </p>
              <p className="mt-4 font-mono text-xs text-[#091426]">Workshop waitlist open</p>
            </div>

            <div className="rounded-[10px] border border-[#E2E8F0] bg-[#F6F8FB] p-6">
              <p className="font-mono text-xs font-bold text-[#091426]">COHORT // 6 WEEKS</p>
              <h3 className="mt-2 text-lg font-bold text-[#091426]">
                Six-Week Applied Security Cohort
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Multi-week applied security track with mentor reviews and practical capstone.
              </p>
              <p className="mt-4 font-mono text-xs text-[#475569]">Pilot waitlist open</p>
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
            <h2 className="mt-3 text-[#091426]">Security priorities by industry</h2>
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

          <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-7 lg:grid-cols-4">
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
              Explore all platforms &rarr;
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
                <h3 className="mt-4 text-2xl font-bold text-[#091426]">{featuredArticle.title}</h3>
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
                    <span className="font-mono text-xs font-bold text-[#1755B8]">{art.tag}</span>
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
