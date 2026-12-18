import Link from "next/link";
import { CyfraLogo } from "./CyfraLogo";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#1E293B] bg-[#091426] text-[#E2E8F0]">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="inline-block rounded-[8px] bg-white p-1">
              <CyfraLogo size="md" />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CBD5E1]">
              CYFRA — Engineering Digital Resilience. Protect. Empower. Innovate.
              Integrated cybersecurity services, compliance technology, and practitioner
              education.
            </p>
            <p className="mt-3 text-xs text-[#94A3B8]">
              Shield SaaS and hosted Academy LMS are in discovery/waitlist and clearly
              labelled where planned.
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              Guard Services
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/guard" className="text-[#CBD5E1] hover:text-white hover:underline">
                  CYFRA Guard
                </Link>
              </li>
              <li>
                <Link href="/guard/web-app-vapt" className="text-[#CBD5E1] hover:text-white hover:underline">
                  Web App VAPT
                </Link>
              </li>
              <li>
                <Link
                  href="/guard/network-cloud-review"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Network &amp; Cloud Review
                </Link>
              </li>
              <li>
                <Link
                  href="/guard/iso-27001-readiness"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  ISO 27001 Readiness
                </Link>
              </li>
              <li>
                <Link href="/guard/methodology" className="text-[#CBD5E1] hover:text-white hover:underline">
                  Methodology
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              Platforms &amp; Academy
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/products" className="text-[#CBD5E1] hover:text-white hover:underline">
                  Software &amp; Platforms
                </Link>
              </li>
              <li>
                <Link href="/shield" className="text-[#CBD5E1] hover:text-white hover:underline">
                  CYFRA Shield (Planned)
                </Link>
              </li>
              <li>
                <Link href="/shield/early-access" className="text-[#CBD5E1] hover:text-white hover:underline">
                  Shield Early Access
                </Link>
              </li>
              <li>
                <Link href="/academy" className="text-[#CBD5E1] hover:text-white hover:underline">
                  CYFRA Academy
                </Link>
              </li>
              <li>
                <Link href="/academy/workshops" className="text-[#CBD5E1] hover:text-white hover:underline">
                  Workshops &amp; Waitlist
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-[#CBD5E1] hover:text-white hover:underline">
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              Trust &amp; Legal
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/company" className="text-[#CBD5E1] hover:text-white hover:underline">
                  Company
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#CBD5E1] hover:text-white hover:underline">
                  Contact Sales
                </Link>
              </li>
              <li>
                <Link href="/trust" className="text-[#CBD5E1] hover:text-white hover:underline">
                  Trust Centre
                </Link>
              </li>
              <li>
                <Link href="/trust/disclosure" className="text-[#CBD5E1] hover:text-white hover:underline">
                  Vulnerability Disclosure
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="text-[#CBD5E1] hover:text-white hover:underline">
                  Privacy Notice
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="text-[#CBD5E1] hover:text-white hover:underline">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#1E293B] pt-6 text-xs text-[#CBD5E1] sm:flex-row sm:items-center">
          <p>&copy; 2026 CYFRA. All rights reserved. Legal entity registration details pending founder confirmation.</p>
          <p>Do not submit credentials, secrets, or sensitive evidence via public forms.</p>
        </div>
      </div>
    </footer>
  );
}
