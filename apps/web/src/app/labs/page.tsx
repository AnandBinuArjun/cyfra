import Link from "next/link";
import { PageHeader } from "@/components/PageShell";
import { Planner } from "./Planner";
import { pageMeta } from "@/lib/page-meta";
export const metadata = pageMeta({
  title: "CYFRA Labs | Free security planning tools",
  description:
    "Build a local checklist for cloud access, incident response, audit evidence, release reviews or privacy inventories.",
});
export default function Labs() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "CYFRA Labs" }]}
        eyebrow="CYFRA Labs"
        title="Hands-on security planning"
        description="Free tools for your next team review. Work in your browser without uploading system data or creating an account."
      />
      <Planner />
      <section className="evidence">
        <div className="frame practice">
          <p className="kicker">Field guides</p>
          <h2>Take the next step</h2>
          <div>
            {[
              ["Readiness self-check", "Review five practices with your team.", "/tools/readiness"],
              [
                "Exposure checklist",
                "Review your perimeter and ownership records.",
                "/tools/exposure",
              ],
              ["Engineering guides", "Prepare for an assessment or audit.", "/resources"],
            ].map(([title, copy, path]) => (
              <Link key={title} href={path!}>
                <h3>{title} →</h3>
                <p>{copy}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
