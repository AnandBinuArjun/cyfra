export interface ProductModule {
  id: string;
  name: string;
  tagline: string;
  category: string;
  image: string;
  description: string;
}

export interface SuiteModule {
  name: string;
  tagline: string;
  description: string;
}

export const CORE_PRODUCTS: ProductModule[] = [
  {
    id: "aegis",
    name: "Aegis",
    tagline: "Cybersecurity Platform",
    category: "Core Platform",
    image: "/images/products/aegis.png",
    description:
      "Unified cybersecurity operations platform designed to centralise security posture visibility and defensive workflows.",
  },
  {
    id: "forensic-nexus",
    name: "ForensicNexus",
    tagline: "Digital Forensics Platform",
    category: "DFIR & Evidence",
    image: "/images/products/forensic-nexus.png",
    description:
      "Digital forensics and evidence analysis platform supporting structured incident investigation and chain-of-custody workflows.",
  },
  {
    id: "identity-sentinel",
    name: "IdentitySentinel",
    tagline: "Identity & Access Security",
    category: "IAM Security",
    image: "/images/products/identity-sentinel.png",
    description:
      "Identity and access security tooling focused on privileged access hygiene, authentication controls, and entitlement visibility.",
  },
  {
    id: "cybertrace",
    name: "Cybertrace",
    tagline: "Threat Hunting & Investigation",
    category: "Threat Hunting",
    image: "/images/products/cybertrace.png",
    description:
      "Threat hunting and investigation software built to help security practitioners trace indicators and reconstruct event timelines.",
  },
  {
    id: "nexus-os",
    name: "NexusOS",
    tagline: "Secure • Modular • Intelligent OS",
    category: "Hardened OS",
    image: "/images/products/nexus-os.png",
    description:
      "Secure, modular operating system architecture engineered for isolated security operations and controlled practitioner environments.",
  },
  {
    id: "cloud-sentinel",
    name: "CloudSentinel",
    tagline: "Cloud Security Posture & Compliance",
    category: "AWS • Azure • Multi-Cloud",
    image: "/images/products/cloud-sentinel.png",
    description:
      "Multi-cloud security posture and compliance monitoring across AWS, Azure, and hybrid cloud environments.",
  },
];

export const SUITE_MODULES: SuiteModule[] = [
  {
    name: "Cyber-RANGE Enterprise",
    tagline: "Cybersecurity Training & Simulation Range",
    description:
      "Hands-on simulation range for practitioner training, defensive drills, and isolated lab exercises.",
  },
  {
    name: "AIPT-RF",
    tagline: "AI-Assisted Penetration Testing",
    description:
      "Practitioner-guided penetration testing workflow tooling designed to support structured reconnaissance and reporting.",
  },
  {
    name: "ThreatIntel",
    tagline: "CTI Analysis Pipeline (Collect • Enrich • Correlate • Detect)",
    description:
      "Cyber threat intelligence pipeline for collecting, enriching, correlating, and detecting adversary indicators.",
  },
  {
    name: "Local AI SIEM",
    tagline: "On-Premise Threat Detection & Response",
    description:
      "On-premise telemetry correlation and threat detection engineered for organisations requiring local data residency.",
  },
  {
    name: "SecureVault",
    tagline: "Enterprise Secrets & Access Management",
    description:
      "Centralised secrets management and controlled access governance for credentials, keys, and tokens.",
  },
  {
    name: "CivicShield",
    tagline: "Digital Safety for Communities",
    description:
      "Community-oriented digital safety and cyber hygiene software focused on public awareness and protection.",
  },
];
