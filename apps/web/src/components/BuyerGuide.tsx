import Link from "next/link";
const faqs = [
  [
    "Which assessment should we start with?",
    "Choose a web and API assessment for a product release, a cloud review for infrastructure or permission changes, and ISO 27001 readiness when you need to organise controls and evidence.",
  ],
  [
    "How much will a review cost?",
    "The main factors are the number of systems, user roles and environments, the depth of testing and the retest scope. Prepare a short inventory so the team can agree a quote and delivery window.",
  ],
  [
    "What can we share before signing an agreement?",
    "Start with approximate counts, business priorities and a target date. Keep credentials, customer records, logs and confidential evidence out of public forms.",
  ],
  [
    "Will a readiness review certify us?",
    "No. The review identifies gaps, evidence and owners. Certification requires an independent certification body.",
  ],
  [
    "How do we know a fix worked?",
    "Agree on a verification criterion with the reviewer. After deployment, the reviewer checks the agreed scope again and records the outcome, evidence and any remaining risk.",
  ],
];
export function BuyerGuide() {
  return (
    <section className="frame example faq">
      <div>
        <p className="kicker">Before you start</p>
        <h2>Questions from your team</h2>
        <Link className="more" href="/labs">
          Build a review plan →
        </Link>
      </div>
      <div>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function Proof() {
  return (
    <section className="evidence">
      <div className="frame example">
        <div>
          <p className="kicker">Inside a review</p>
          <h2>What happens after a finding?</h2>
          <p>
            Give engineers a clear action and give reviewers the evidence to close it. Follow one
            example from a cloud access review.
          </p>
          <Link className="more" href="/guard/methodology">
            See the full methodology →
          </Link>
        </div>
        <article>
          <p className="kicker">Illustrative report · 01</p>
          <h3>Access outlasted a project</h3>
          <dl>
            {[
              ["Finding", "A contractor still holds a project role after handover."],
              ["Owner", "The platform team removes the expired assignment."],
              [
                "Retest",
                "Compare the updated access list with the approved roster. Attach the dated review.",
              ],
            ].map(([a, b]) => (
              <div key={a}>
                <dt>{a}</dt>
                <dd>{b}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>
    </section>
  );
}
