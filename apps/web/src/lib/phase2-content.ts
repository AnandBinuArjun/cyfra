export interface IndustryContent {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  priorities: string[];
}

export const INDUSTRIES: Record<string, IndustryContent> = {
  saas: {
    slug: "saas",
    name: "SaaS",
    headline: "Security & buyer-readiness for multi-tenant SaaS teams",
    summary:
      "Address tenant isolation, API access controls, and enterprise security questionnaires with evidence-backed VAPT and ISO 27001 readiness.",
    priorities: [
      "Multi-tenant IDOR & RBAC verification",
      "Cloud IAM and object-storage isolation",
      "ISO 27001 Statement of Applicability readiness",
    ],
  },
  fintech: {
    slug: "fintech",
    name: "FinTech",
    headline: "High-assurance application and cloud reviews for FinTech",
    summary:
      "Structured security testing for payment workflows, API gateways, and sensitive financial data boundaries.",
    priorities: [
      "Authentication, session, and transaction integrity testing",
      "Network segmentation and key-management review",
      "Audit-ready remediation and retest evidence",
    ],
  },
  healthcare: {
    slug: "healthcare",
    name: "Healthcare",
    headline: "Protecting patient records and clinical workflows",
    summary:
      "Practical risk management, access control verification, and DPDP data-handling hygiene for healthcare providers and HealthTech.",
    priorities: [
      "Least-privilege access to patient portals and APIs",
      "DPDP notice, consent, and retention hygiene",
      "Backup isolation and incident readiness",
    ],
  },
  education: {
    slug: "education",
    name: "Education",
    headline: "Securing student portals, EdTech APIs, and staff access",
    summary:
      "Scoped web application testing and security awareness training tailored for universities and EdTech platforms.",
    priorities: [
      "Student and faculty portal VAPT",
      "Data minimisation for learner records",
      "Practitioner workshops for IT teams",
    ],
  },
  sme: {
    slug: "sme",
    name: "SME & Exporters",
    headline: "Pragmatic security baselines for growing Indian SMEs",
    summary:
      "Right-sized VAPT, cloud hardening, and compliance readiness designed for export-oriented and mid-market teams.",
    priorities: [
      "Clear remediation priorities without enterprise bloat",
      "Buyer due-diligence readiness",
      "CYFRA Shield design-partner posture tracking",
    ],
  },
};

export interface SolutionContent {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  deliverables: string[];
}

export const SOLUTIONS: Record<string, SolutionContent> = {
  "dpdp-readiness": {
    slug: "dpdp-readiness",
    name: "DPDP Readiness",
    headline: "Structured readiness for India's DPDP framework",
    summary:
      "Map personal data inventories, purpose limitation, separate marketing consent, and deletion workflows with legal-reviewable evidence.",
    deliverables: [
      "Personal data inventory & lawful basis mapping",
      "Consent & withdrawal workflow review",
      "Retention and breach-escalation runbook alignment",
    ],
  },
  "virtual-ciso": {
    slug: "virtual-ciso",
    name: "Virtual CISO Advisory",
    headline: "Part-time security leadership for scaling teams",
    summary:
      "Practitioner guidance on risk registers, vendor reviews, and board/auditor reporting without full-time executive overhead.",
    deliverables: [
      "Quarterly risk register & treatment governance",
      "Security architecture & vendor review cadence",
      "Audit and enterprise buyer questionnaire support",
    ],
  },
  "cloud-security": {
    slug: "cloud-security",
    name: "Cloud Security",
    headline: "Configuration, IAM, and perimeter hardening",
    summary:
      "Eliminate privilege sprawl, public storage exposure, and weak network segmentation across AWS, Azure, and GCP.",
    deliverables: [
      "IAM least-privilege & MFA baseline review",
      "VPC/subnet and ingress exposure analysis",
      "Logging, backup, and secret-handling checks",
    ],
  },
};

export interface ResourceArticle {
  slug: string;
  tag: string;
  title: string;
  author: string;
  reviewed: string;
  summary: string;
  sections: Array<{ heading: string; body: string }>;
  citations: string[];
}

export const RESOURCE_ARTICLES: Record<string, ResourceArticle> = {
  "web-app-vapt-preparation-india": {
    slug: "web-app-vapt-preparation-india",
    tag: "VAPT India",
    title: "Preparing an engineering team for Web Application VAPT",
    author: "CYFRA Guard Practice",
    reviewed: "2026-12-18",
    summary:
      "How to define test boundaries, provision role-based test accounts, and schedule remediation retests without disrupting production.",
    sections: [
      {
        heading: "1. Define explicit scope and Rules of Engagement",
        body: "List every in-scope hostname, API base path, and environment. Written authorisation and emergency contacts must be signed before active testing starts.",
      },
      {
        heading: "2. Provision representative test accounts",
        body: "Provide at least two non-privileged accounts in separate tenants plus an admin account so testers can verify horizontal and vertical access control.",
      },
      {
        heading: "3. Plan your verification retest window",
        body: "Group fixes by severity, deploy to staging or production, and schedule a scoped retest to confirm remediation.",
      },
    ],
    citations: ["OWASP Application Security Verification Standard (ASVS)", "OWASP Web Security Testing Guide (WSTG)"],
  },
  "iso-27001-readiness-vs-certification": {
    slug: "iso-27001-readiness-vs-certification",
    tag: "ISO 27001 Readiness",
    title: "Separating ISO 27001 readiness from certification claims",
    author: "CYFRA Guard Practice",
    reviewed: "2026-12-18",
    summary:
      "Why internal readiness scores measure implementation progress only, and how to prepare defensible Statement of Applicability rationale.",
    sections: [
      {
        heading: "1. Readiness is not certification",
        body: "Only an accredited certification body can issue an ISO/IEC 27001 certificate after Stage 1 and Stage 2 audits. Readiness assessments identify gaps early.",
      },
      {
        heading: "2. Document Not Applicable rationale",
        body: "Never mark a control Not Applicable without written risk and scope justification that an external auditor can verify.",
      },
    ],
    citations: ["ISO/IEC 27001:2022 Information Security Management Systems"],
  },
  "dpdp-consent-and-data-hygiene": {
    slug: "dpdp-consent-and-data-hygiene",
    tag: "DPDP Readiness",
    title: "Practical data inventory and consent hygiene for SMEs",
    author: "CYFRA Compliance Practice",
    reviewed: "2026-12-18",
    summary:
      "Structuring purpose limitation, separate marketing opt-in, and deletion workflows ahead of regulatory enforcement.",
    sections: [
      {
        heading: "1. Separate service processing from marketing consent",
        body: "Never bundle marketing opt-in as a mandatory checkbox on contact or support forms. Store consent grant and withdrawal timestamps separately.",
      },
      {
        heading: "2. Minimise public form fields",
        body: "Collect only what is needed to qualify an enquiry. Never collect passwords, keys, or sensitive evidence on public web forms.",
      },
    ],
    citations: ["Digital Personal Data Protection Act, 2023 (India) — verify current rules with legal counsel"],
  },
};
