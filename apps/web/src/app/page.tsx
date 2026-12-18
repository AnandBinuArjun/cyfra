import type { Metadata } from "next";
import Link from "next/link";
import { StatusChip } from "@cyfra/ui";
import { HeroArchitectureDiagram } from "@/components/GeometricIllustration";
import { PlatformPreviewCard } from "@/components/PlatformPreview";
import { CORE_PRODUCTS } from "@/lib/products-catalog";

export const metadata: Metadata = {
  title: "CYFRA | Security for a world that never stands still",
  description:
    "Protect your organisation, strengthen compliance and build cybersecurity capabilities with practitioner-led solutions across Guard, Academy, and Shield.",
};

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. Hero — Chatwoot-inspired crisp editorial header + framed workspace preview */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(#CBD5E1 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative mx-auto max-w-[1440px] px-4 pt-14 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F5F7FA] px-3.5 py-1.5 text-xs font-semibold text-[#091426]">
              <span className="h-2 w-2 rounded-full bg-[#B51235]" aria-hidden="true" />
              <span>India-First Enterprise Cybersecurity</span>
              <span className="text-[#CBD5E1]">|</span>
              <span className="text-[#1755B8]">Protect &bull; Empower &bull; Innovate</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#091426] sm:text-5xl lg:text-[58px] lg:leading-[1.08]">
              Security for a world that{" "}
              <span className="text-[#B51235]">never stands still.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Integrated cybersecurity services, compliance technology and professional
              education designed for an evolving digital landscape.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[6px] bg-[#B51235] px-7 py-3 text-base font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#960E2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B51235]"
              >
                Speak to an expert
              </Link>
              <Link
                href="/guard"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[6px] border border-[#CBD5E1] bg-white px-7 py-3 text-base font-semibold text-[#091426] transition-colors duration-150 hover:border-[#091426] hover:bg-[#F5F7FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8]"
              >
                Explore CYFRA
              </Link>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-5xl">
            <PlatformPreviewCard />
          </div>
        </div>
      </section>

      {/* 2. Three Divisions Bento */}
      <section className="border-b border-[#E2E8F0] bg-[#F5F7FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1755B8]">
              Unified Architecture
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#091426] sm:text-4xl">
              Three focused divisions. One practitioner standard.
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Testing, capability building, and compliance tracking operate within strict,
              isolated security boundaries.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <article className="flex flex-col justify-between rounded-[14px] border border-[#E2E8F0] bg-white p-7 shadow-xs transition-shadow hover:shadow-md">
              <div>
                <div className="h-1.5 w-12 rounded-full bg-[#B51235]" aria-hidden="true" />
                <div className="mt-5">
                  <StatusChip tone="crimson">CYFRA Guard</StatusChip>
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#091426]">
                  Security Services &amp; Readiness
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Scoped web application VAPT, network and cloud configuration reviews, and
                  ISO 27001 readiness with evidence-backed reporting and retesting.
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-[#475569]">
                  <li>&bull; Signed rules of engagement before testing</li>
                  <li>&bull; Reproducible findings &amp; remediation guidance</li>
                  <li>&bull; Scoped verification retest included</li>
                </ul>
              </div>
              <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                <Link
                  href="/guard"
                  className="text-sm font-semibold text-[#B51235] hover:underline"
                >
                  Explore Guard services &rarr;
                </Link>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-[14px] border border-[#E2E8F0] bg-white p-7 shadow-xs transition-shadow hover:shadow-md">
              <div>
                <div className="h-1.5 w-12 rounded-full bg-[#1755B8]" aria-hidden="true" />
                <div className="mt-5">
                  <StatusChip tone="blue">CYFRA Academy</StatusChip>
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#091426]">
                  Practitioner Security Education
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Hands-on two-day workshops and six-week applied cohorts in isolated,
                  authorised lab environments. Join the pilot waitlist for confirmed dates.
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-[#475569]">
                  <li>&bull; Isolated, disposable training labs</li>
                  <li>&bull; Clear prerequisites &amp; transparent outcomes</li>
                  <li>&bull; Opaque public certificate verification</li>
                </ul>
              </div>
              <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                <Link
                  href="/academy/workshops"
                  className="text-sm font-semibold text-[#1755B8] hover:underline"
                >
                  Join Academy waitlist &rarr;
                </Link>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-[14px] border border-[#E2E8F0] bg-white p-7 shadow-xs transition-shadow hover:shadow-md">
              <div>
                <div className="h-1.5 w-12 rounded-full bg-[#091426]" aria-hidden="true" />
                <div className="mt-5">
                  <StatusChip tone="navy">CYFRA Shield &bull; Planned</StatusChip>
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#091426]">
                  Compliance &amp; Posture Tracker
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  An India-first workspace for tracking ISO 27001 and DPDP readiness,
                  controls, evidence quarantine, and risk registers.
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-[#475569]">
                  <li>&bull; PostgreSQL Row-Level Security isolation</li>
                  <li>&bull; Readiness separated from coverage</li>
                  <li>&bull; Open to 3–5 design partners</li>
                </ul>
              </div>
              <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                <Link
                  href="/shield/early-access"
                  className="text-sm font-semibold text-[#091426] hover:underline"
                >
                  Apply for early access &rarr;
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Alternating Split Showcase: Guard Methodology & Architecture */}
      <section className="border-b border-[#E2E8F0] bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#B51235]">
              CYFRA Guard Packages
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#091426] sm:text-4xl">
              Defined scope, written authorisation, verified fixes.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Every engagement follows a disciplined lifecycle: Qualification &rarr; Signed
              Rules of Engagement &rarr; Practitioner Delivery &amp; Peer QA &rarr;
              Evidence-Backed Report &rarr; Scoped Retest.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  title: "Web Application & API VAPT",
                  desc: "OWASP ASVS-aligned manual and structured testing of auth, tenant access control, and business logic.",
                  href: "/guard/web-app-vapt",
                },
                {
                  title: "Network & Cloud Configuration Review",
                  desc: "IAM least-privilege, segmentation, storage exposure, and logging review across AWS, Azure, and GCP.",
                  href: "/guard/network-cloud-review",
                },
                {
                  title: "ISO 27001 Readiness Advisory",
                  desc: "Gap assessment, risk register setup, and evidence preparation ahead of external audits.",
                  href: "/guard/iso-27001-readiness",
                },
              ].map((pkg) => (
                <Link
                  key={pkg.href}
                  href={pkg.href}
                  className="block rounded-[10px] border border-[#E2E8F0] p-4 transition-colors hover:border-[#1755B8] hover:bg-[#F5F7FA]"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#091426]">{pkg.title}</h3>
                    <span className="text-xs font-semibold text-[#1755B8]">
                      View scope &rarr;
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">{pkg.desc}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroArchitectureDiagram />
          </div>
        </div>
      </section>

      {/* 3b. Software & Platforms Built by CYFRA */}
      <section className="border-b border-[#E2E8F0] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1755B8]">
                Built by CYFRA
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#091426]">
                Software &amp; Security Platforms
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Modular platforms across threat hunting, digital forensics, IAM, hardened
                OS, and multi-cloud posture.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex min-h-[44px] items-center rounded-[10px] border border-[#CBD5E1] px-5 py-2.5 text-sm font-semibold text-[#091426] hover:border-[#091426] hover:bg-[#F5F7FA]"
            >
              Explore all 12 platforms &rarr;
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_PRODUCTS.map((product) => (
              <Link
                key={product.id}
                href="/products"
                className="group flex flex-col overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-white transition-shadow hover:shadow-md"
              >
                <div className="flex h-44 items-center justify-center bg-[#091426] p-4">
                  <img
                    src={product.image}
                    alt={`${product.name} — ${product.tagline}`}
                    className="max-h-36 w-auto object-contain transition-transform group-hover:scale-[1.02]"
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

      {/* 4. Sectors, Readiness Self-Check & Trust */}
      <section className="border-b border-[#E2E8F0] bg-[#F5F7FA] py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="rounded-[14px] border border-[#E2E8F0] bg-white p-7 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1755B8]">
              Industry Focus
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#091426]">
              Built for Indian SMEs &amp; mid-market buyers
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Tailored guidance for teams navigating enterprise due diligence, DPDP
              readiness, and ISO 27001 audits.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { label: "SaaS", href: "/industries/saas" },
                { label: "FinTech", href: "/industries/fintech" },
                { label: "Healthcare", href: "/industries/healthcare" },
                { label: "Education", href: "/industries/education" },
                { label: "SME & Exporters", href: "/industries/sme" },
              ].map((sector) => (
                <Link
                  key={sector.href}
                  href={sector.href}
                  className="inline-flex min-h-[36px] items-center rounded-full border border-[#E2E8F0] bg-[#F5F7FA] px-3.5 py-1 text-xs font-semibold text-[#091426] hover:border-[#1755B8] hover:text-[#1755B8]"
                >
                  {sector.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[14px] border border-[#E2E8F0] bg-white p-7 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#B51235]">
              Self-Assessment &amp; Trust
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#091426]">
              Transparent engineering &amp; readiness tools
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Benchmark your baseline controls with our local readiness questionnaire or
              review our data minimisation and vulnerability disclosure policies.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="/tools/readiness"
                className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#1755B8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#124494]"
              >
                Try readiness check
              </Link>
              <Link
                href="/trust"
                className="inline-flex min-h-[44px] items-center rounded-[10px] border border-[#CBD5E1] px-5 py-2.5 text-sm font-semibold text-[#091426] hover:bg-[#F5F7FA]"
              >
                Trust &amp; security
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Midnight Navy Enterprise CTA Banner */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[16px] bg-[#091426] p-8 text-white shadow-lg lg:p-14">
            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
                  Start With Scope
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
                  Ready to scope an assessment or join our pilot?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#E2E8F0] sm:text-base">
                  Speak directly with a CYFRA practitioner about Web App VAPT, Cloud
                  Review, ISO 27001 readiness, Academy cohorts, or Shield design-partner
                  discovery.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] bg-[#B51235] px-6 py-3 text-sm font-semibold text-white hover:bg-[#960E2B]"
                >
                  Speak to an expert
                </Link>
                <Link
                  href="/resources"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-[#475569] px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Read guides
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
