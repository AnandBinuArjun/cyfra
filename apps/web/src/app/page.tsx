import Image from "next/image";
import { ServiceArt } from "@/components/ServiceArt";
import { BuyerGuide, Proof } from "@/components/BuyerGuide";
import { pageMeta } from "@/lib/page-meta";
import { BrandScene } from "@/components/BrandScene";
import Link from "next/link";
import { StatusChip } from "@cyfra/ui";
import {
  IndustryShowcase,
  ShieldProductShowcase,
} from "@/components/HomeInteractiveSections";
import { RESOURCE_ARTICLES } from "@/lib/phase2-content";
import { CORE_PRODUCTS } from "@/lib/products-catalog";

export const metadata = pageMeta({
  title: "CYFRA | Application security, cloud reviews and ISO 27001 readiness",
  description:
    "CYFRA helps organisations identify security risks, strengthen compliance and develop cybersecurity capabilities through professional services, technology and education.",
});

const divisions = [
  [
    "Guard",
    "Cybersecurity services",
    "/guard",
    "M12 2 3.5 5v6c0 5 4 9 8.5 11 4.5-2 8.5-6 8.5-11V5L12 2ZM8 12l3 3 5-6",
  ],
  [
    "Shield",
    "Compliance platform preview",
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
  [
    "Virtual CISO",
    "Set security priorities, assign owners and report progress to leadership.",
    "/solutions/virtual-ciso",
  ],
  [
    "Incident response planning",
    "Build a checklist for escalation, communications and evidence handling.",
    "/labs?plan=incident",
  ],
  [
    "Software engineering",
    "Explore how our engineering projects address identity, cloud access and digital investigations.",
    "/products",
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
      <path
        transform={down ? "rotate(90 12 12)" : undefined}
        d="M3 12h17m-7-7 7 7-7 7"
      />
    </svg>
  );
}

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
              Secure by design.
              <br />
              Engineered for
              <br />
              <span>tomorrow</span>
              <em>.</em>
            </h1>
            <p className="deck">
              CYFRA helps teams build secure software, protect cloud
              infrastructure and prove that security fixes work.
            </p>
            <div className="actions">
              <Link href="#services">
                Explore services <Arrow down />
              </Link>
              <Link href="/contact">
                Talk to an expert <Arrow />
              </Link>
            </div>
          </div>
          <BrandScene />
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
              <ServiceArt index={i} />
              <h3>{name}</h3>
              <p>{copy}</p>
            </Link>
          ))}
        </div>
        <Link href="/guard/methodology">
          How we assess and verify fixes <Arrow />
        </Link>
      </section>
      <section className="showcase py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1755B8]">
              CYFRA Shield
            </p>
            <h2 className="mt-3 text-[#091426]">
              From control gaps to audit evidence.
            </h2>
          </div>
          <div className="mt-10">
            <ShieldProductShowcase />
          </div>
        </div>
      </section>
      <section className="border-b border-[#E2E8F0] bg-[#F6F8FB] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#B51235]">
              Industry Solutions
            </p>
            <h2 className="mt-3 text-[#091426]">
              Security priorities by industry
            </h2>
          </div>
          <div className="mt-10">
            <IndustryShowcase />
          </div>
        </div>
      </section>
      <Proof />{" "}
      <section className="border-b border-[#E2E8F0] bg-[#F6F8FB] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1755B8]">
                CYFRA Technologies · Project previews
              </p>
              <h2 className="mt-2 text-[#091426]">
                Software &amp; Security Platforms
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex min-h-[44px] items-center rounded-[6px] border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#091426] hover:border-[#091426]"
            >
              Explore all platforms &rarr;
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_PRODUCTS.filter((p) =>
              [
                "cloud-sentinel",
                "identity-sentinel",
                "forensic-nexus",
              ].includes(p.id),
            ).map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group flex flex-col overflow-hidden rounded-[10px] border border-[#E2E8F0] bg-white transition-shadow duration-200 hover:shadow-md"
              >
                <div className="flex h-44 items-center justify-center bg-[#091426] p-4">
                  <Image
                    width={600}
                    height={420}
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
      <section className="showcase lab-preview">
        <div className="frame example">
          <div>
            <p className="kicker">CYFRA Labs</p>
            <h2>Build your next review plan</h2>
            <p>
              Choose a checklist, mark what’s ready and save a copy on your
              device. Your answers stay in your browser.
            </p>
            <Link className="more" href="/labs">
              Explore all five checklists →
            </Link>
          </div>
          <div className="plan-links">
            {[
              "Cloud access",
              "Incident response",
              "Audit evidence",
              "Release review",
              "Privacy inventory",
            ].map((title, i) => (
              <Link
                key={title}
                href={
                  "/labs?plan=" +
                  ["cloud", "incident", "audit", "release", "privacy"][i]
                }
              >
                {title}
                <Arrow />
              </Link>
            ))}
          </div>
        </div>
      </section>{" "}
      <section className="academy border-b border-[#E2E8F0] py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-5">
            <StatusChip tone="blue">
              CYFRA Academy &bull; Pilot Waitlist
            </StatusChip>
            <h2 className="mt-4 text-[#091426]">
              Develop the skills to protect what matters.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Practical, lab-first security training built for developers, IT
              teams, and practitioners in isolated, disposable lab environments.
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
              <p className="font-mono text-xs font-bold text-[#1755B8]">
                WORKSHOP // 2 DAYS
              </p>
              <h3 className="mt-2 text-lg font-bold text-[#091426]">
                Two-Day Practitioner Security Workshop
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Web risks, authentication pitfalls, and remediation verification
                in isolated labs.
              </p>
              <p className="mt-4 font-mono text-xs text-[#091426]">
                Workshop pilot · Dates pending
              </p>
            </div>

            <div className="rounded-[10px] border border-[#E2E8F0] bg-[#F6F8FB] p-6">
              <p className="font-mono text-xs font-bold text-[#091426]">
                COHORT // 6 WEEKS
              </p>
              <h3 className="mt-2 text-lg font-bold text-[#091426]">
                Six-Week Applied Security Cohort
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Multi-week applied security track with mentor reviews and
                practical capstone.
              </p>
              <p className="mt-4 font-mono text-xs text-[#475569]">
                Cohort pilot · Dates pending
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#B51235]">
                Research &amp; Readiness
              </p>
              <h2 className="mt-2 text-[#091426]">
                Practitioner guides &amp; tools
              </h2>
            </div>
            <div className="flex gap-4 text-sm font-semibold">
              <Link
                href="/tools/readiness"
                className="text-[#1755B8] hover:underline"
              >
                Readiness tool &rarr;
              </Link>
              <Link
                href="/resources"
                className="text-[#091426] hover:underline"
              >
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
                  {featuredArticle.author} &bull; Reviewed{" "}
                  {featuredArticle.reviewed}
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
                    <h3 className="mt-2 text-lg font-bold text-[#091426]">
                      {art.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569]">{art.summary}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between pt-3 text-xs">
                    <span className="font-mono text-[#475569]">
                      {art.reviewed}
                    </span>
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
      <BuyerGuide />
    </div>
  );
}
