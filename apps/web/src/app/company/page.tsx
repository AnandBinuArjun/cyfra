import { Structure } from "@/components/Structure";
import { pageMeta } from "@/lib/page-meta";
import Link from "next/link";
import { PageHeader } from "@/components/PageShell";

export const metadata = pageMeta({
  title: "Company | CYFRA",
  description:
    "About CYFRA: practitioner-led cybersecurity services, education, and compliance readiness for Indian organisations.",
});

export default function CompanyPage() {
  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Company" }]}
        eyebrow="About CYFRA"
        eyebrowTone="neutral"
        title="Security work your team can verify"
        description="CYFRA works with engineering and compliance teams in India. Our starting point is a practical question. What evidence would show that this risk has been addressed?"
      />

      <Structure />
      <section className="evidence">
        <div className="frame practice">
          <p className="kicker">Engineering portfolio</p>
          <h2>Explore the public source code</h2>
          <p>
            Independent projects by Anand Binu Arjun. These examples demonstrate engineering work
            and make no claims about client deployments.
          </p>
          <div className="mt-8">
            {[
              ["IdentitySentinel", "Identity and access management lab", "IdentitySentinel"],
              ["ForensicNexus", "Digital forensics workflows", "FORENSIC-NEXUS"],
              ["Cyber Range Enterprise", "Training environment design", "Cyber-RANGE-Enterprise"],
            ].map(([name, detail, repo]) => (
              <a key={repo} href={"https://github.com/AnandBinuArjun/" + repo}>
                <span>GitHub ↗</span>
                <h3>{name}</h3>
                <p>{detail}</p>
              </a>
            ))}
          </div>
          <Link href="/trust">Read our Trust Centre →</Link>
        </div>
      </section>
    </div>
  );
}
