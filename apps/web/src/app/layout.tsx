import type { Metadata } from "next";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/600.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "./",
  },
  title: {
    default: "CYFRA | Engineering Digital Resilience",
    template: "%s | CYFRA",
  },
  description:
    "Practitioner-led cybersecurity services, education, and compliance readiness for Indian SMEs and mid-market organisations. Protect. Empower. Innovate.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "CYFRA",
    title: "CYFRA | Engineering Digital Resilience",
    description:
      "Practitioner-led cybersecurity services, education, and compliance readiness for Indian SMEs and mid-market organisations.",
    images: [
      {
        url: "/images/cyfra-original.jpeg",
        width: 1024,
        height: 1024,
        alt: "CYFRA logo",
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "CYFRA",
    url: SITE_URL,
    description:
      "Enterprise cybersecurity services, education, and compliance readiness software.",
  };

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white text-[#475569] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
