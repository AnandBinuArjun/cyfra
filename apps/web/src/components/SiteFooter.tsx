import Link from "next/link";
import { CyfraLogo } from "./CyfraLogo";

export function SiteFooter() {
  return (
    <footer className="bg-[#061126] text-[#E2E8F0]">
      {/* Section 20: Final Enterprise Conversion Banner */}
      <div className="bg-[#1551C2]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:px-16">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              Start a conversation
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              What do you need to secure?
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-[6px] bg-white px-6 py-3 text-sm font-semibold text-[#1551C2] hover:bg-[#EFF5FF]"
          >
            Plan a consultation →
          </Link>
        </div>
      </div>

      {/* 6-Column Enterprise Footer */}
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-3">
            <div className="inline-block">
              <CyfraLogo size="md" />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#CBD5E1]">
              Integrated cybersecurity services, compliance technology, and
              professional education.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              CYFRA
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/company"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/partners"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Partnerships
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/guard/web-app-vapt"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Application Security
                </Link>
              </li>
              <li>
                <Link
                  href="/guard/network-cloud-review"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Cloud Security
                </Link>
              </li>
              <li>
                <Link
                  href="/guard/iso-27001-readiness"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Compliance Readiness
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/virtual-ciso"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Security Advisory
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Products
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/products"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Platforms
                </Link>
              </li>
              <li>
                <Link
                  href="/shield"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Shield
                </Link>
              </li>
              <li>
                <Link
                  href="/shield/early-access"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Early Access
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Academy
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/academy"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Programmes
                </Link>
              </li>
              <li>
                <Link
                  href="/academy/workshops"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Workshops
                </Link>
              </li>
              <li>
                <Link
                  href="/academy/certificate-verification"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Verify ID
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Resources
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/labs" className="text-[#CBD5E1] hover:underline">
                  CYFRA Labs
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/readiness"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Readiness
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/exposure"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Exposure
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Trust
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/trust"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Trust Centre
                </Link>
              </li>
              <li>
                <Link
                  href="/trust/security"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Security
                </Link>
              </li>
              <li>
                <Link
                  href="/trust/disclosure"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Disclosure
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/privacy"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Privacy
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/terms"
                  className="text-[#CBD5E1] hover:text-white hover:underline"
                >
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#1E293B] pt-6 text-xs text-[#CBD5E1] sm:flex-row sm:items-center">
          <p>&copy; 2026 CYFRA. All rights reserved.</p>
          <p>
            Do not submit credentials, secrets, or sensitive evidence via public
            forms.
          </p>
        </div>
      </div>
    </footer>
  );
}
