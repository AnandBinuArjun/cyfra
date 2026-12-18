import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "CYFRA Shield | Compliance & Posture Workspace",
  robots: { index: false, follow: false },
};

export default function ShieldLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-[#475569] antialiased">
        <header className="border-b border-[#E2E8F0] bg-[#091426] text-white">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4">
              <span className="font-bold tracking-tight text-white">CYFRA SHIELD</span>
              <span className="rounded-full bg-[#1755B8] px-2.5 py-0.5 text-xs font-semibold">
                Tenant Workspace
              </span>
            </div>
            <nav aria-label="Shield navigation" className="flex items-center gap-5 text-sm">
              <Link href="/" className="hover:underline">
                Organisation Posture
              </Link>
              <Link href="/partner" className="hover:underline">
                Partner View
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      </body>
    </html>
  );
}
