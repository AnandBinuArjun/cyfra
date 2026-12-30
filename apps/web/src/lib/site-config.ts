import { CORE_PRODUCTS } from "./products-catalog";
export interface NavLinkItem {
  label: string;
  href: string;
  description: string;
  badge?: string;
}

export interface MegaMenuGroup {
  id: string;
  label: string;
  summary: string;
  items: NavLinkItem[];
}

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cyfra.example";
export const PRIVACY_VERSION = "2026-12";

export const LAUNCH_ROUTES = [
  "/",
  "/guard",
  "/guard/web-app-vapt",
  "/guard/network-cloud-review",
  "/guard/iso-27001-readiness",
  "/guard/methodology",
  "/academy",
  "/academy/workshops",
  "/academy/certificate-verification",
  "/products",
  "/labs",
  ...CORE_PRODUCTS.map((p) => "/products/" + p.id),
  "/shield",
  "/shield/early-access",
  "/shield/pricing",
  "/solutions/dpdp-readiness",
  "/solutions/virtual-ciso",
  "/solutions/cloud-security",
  "/industries/saas",
  "/industries/fintech",
  "/industries/healthcare",
  "/industries/education",
  "/industries/sme",
  "/tools/readiness",
  "/tools/exposure",
  "/company",
  "/partners",
  "/careers",
  "/contact",
  "/resources",
  "/resources/web-app-vapt-preparation-india",
  "/resources/iso-27001-readiness-vs-certification",
  "/resources/dpdp-consent-and-data-hygiene",
  "/trust",
  "/trust/disclosure",
  "/trust/subprocessors",
  "/trust/security",
  "/legal/privacy",
  "/legal/terms",
] as const;

export const MEGA_MENU_GROUPS: MegaMenuGroup[] = [
  {
    id: "solutions",
    label: "Solutions",
    summary: "Practitioner-led security aligned to Indian SME and mid-market risk.",
    items: [
      {
        label: "For SaaS teams",
        href: "/industries/saas",
        description: "Prepare for enterprise buyer reviews.",
      },
      {
        label: "For financial services",
        href: "/industries/fintech",
        description: "Prioritise identity, access and evidence.",
      },
      {
        label: "Application & API Security",
        href: "/guard/web-app-vapt",
        description: "Manual + structured testing for customer portals, SaaS, and APIs.",
      },
      {
        label: "ISO 27001 & DPDP Readiness",
        href: "/guard/iso-27001-readiness",
        description: "Gap reviews and evidence structure for your next audit.",
      },
      {
        label: "Continuous Posture Tracking",
        href: "/shield",
        description: "Planned compliance workspace for SMEs. Design-partner discovery open.",
        badge: "Planned",
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    summary: "CYFRA Guard delivers scoped, evidence-backed security assessments.",
    items: [
      {
        label: "CYFRA Guard Overview",
        href: "/guard",
        description: "Scope, written authorisation, deliverables, and retest policy.",
      },
      {
        label: "Web Application VAPT",
        href: "/guard/web-app-vapt",
        description: "OWASP-aligned web and API vulnerability assessment and penetration testing.",
      },
      {
        label: "Network & Cloud Review",
        href: "/guard/network-cloud-review",
        description: "Architecture, IAM, segmentation, and perimeter configuration review.",
      },
      {
        label: "ISO 27001 Readiness",
        href: "/guard/iso-27001-readiness",
        description: "Control gap mapping, risk register setup, and audit preparation.",
      },
      {
        label: "Assessment Methodology",
        href: "/guard/methodology",
        description: "Rules of engagement, evidence standards, and verification retesting.",
      },
    ],
  },
  {
    id: "products",
    label: "Products",
    summary: "CYFRA software platforms, security tooling, and Shield compliance tracker.",
    items: [
      {
        label: "CYFRA Software & Platforms",
        href: "/products",
        description:
          "Aegis, ForensicNexus, IdentitySentinel, Cybertrace, NexusOS, CloudSentinel, and more.",
      },
      {
        label: "CYFRA Shield Overview",
        href: "/shield",
        description: "India-first compliance and posture tracker (in discovery).",
        badge: "Discovery",
      },
      {
        label: "Design-Partner Early Access",
        href: "/shield/early-access",
        description: "Apply to shape workflows for ISO 27001 and DPDP readiness.",
        badge: "Early Access",
      },
    ],
  },
  {
    id: "academy",
    label: "Academy",
    summary: "Hands-on cybersecurity workshops and practitioner cohort waitlist.",
    items: [
      {
        label: "CYFRA Academy",
        href: "/academy",
        description: "Practical, lab-first security education with clear prerequisites.",
      },
      {
        label: "Workshops & Cohort Waitlist",
        href: "/academy/workshops",
        description: "Two-day security workshop and six-week practitioner cohort waitlist.",
      },
      {
        label: "Certificate Verification",
        href: "/academy/certificate-verification",
        description: "Verify completion via opaque public certificate ID.",
      },
    ],
  },
  {
    id: "industries",
    label: "Industries",
    summary: "Sector-focused security and compliance readiness across India.",
    items: [
      {
        label: "SaaS",
        href: "/industries/saas",
        description: "Multi-tenant isolation, API security, and buyer readiness.",
      },
      {
        label: "FinTech",
        href: "/industries/fintech",
        description: "High-assurance application and cloud reviews.",
      },
      {
        label: "Healthcare & Education",
        href: "/industries/healthcare",
        description: "DPDP data-handling hygiene and portal VAPT.",
      },
      {
        label: "SME & Exporters",
        href: "/industries/sme",
        description: "Pragmatic baselines for growing Indian organisations.",
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    summary: "Practitioner guides, self-check tools, and research.",
    items: [
      {
        label: "CYFRA Labs",
        href: "/labs",
        description: "Free planning tools, worked examples and research.",
      },
      {
        label: "Security & Compliance Guides",
        href: "/resources",
        description: "Evidence-based guidance on VAPT, ISO 27001, and DPDP readiness.",
      },
      {
        label: "Readiness Questionnaire",
        href: "/tools/readiness",
        description: "Local ISO 27001 & DPDP baseline self-assessment.",
      },
      {
        label: "Exposure Checklist",
        href: "/tools/exposure",
        description: "Perimeter hygiene & DNS verification prerequisites.",
      },
    ],
  },
  {
    id: "company",
    label: "Company",
    summary: "India-first cybersecurity engineering, advisory, and education.",
    items: [
      {
        label: "Trust Centre",
        href: "/trust",
        description: "Security practices and privacy.",
      },
      {
        label: "About CYFRA",
        href: "/company",
        description: "Mission, operating principles, and transparent scope.",
      },
      {
        label: "Partners",
        href: "/partners",
        description: "Partnering with auditors, vCISOs, and advisors.",
      },
      {
        label: "Careers",
        href: "/careers",
        description: "Practitioner roles and engineering standards.",
      },
      {
        label: "Contact Sales",
        href: "/contact",
        description: "Request a Guard scope review or speak with a practitioner.",
      },
    ],
  },
  {
    id: "trust",
    label: "Trust Centre",
    summary: "Security architecture, privacy, subprocessors, and disclosure.",
    items: [
      {
        label: "Trust & Security Practices",
        href: "/trust",
        description: "How CYFRA handles client data, privacy, and engineering.",
      },
      {
        label: "Security Architecture",
        href: "/trust/security",
        description: "Tenant isolation, RLS, quarantine, and SSRF controls.",
      },
      {
        label: "Vulnerability Disclosure",
        href: "/trust/disclosure",
        description: "Authorised reporting channel and safe-harbour scope.",
      },
      {
        label: "Subprocessors",
        href: "/trust/subprocessors",
        description: "Transparent vendor and hosting disclosure status.",
      },
    ],
  },
];
