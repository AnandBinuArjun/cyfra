"use client";
const examples = {
  "web-app-vapt": [
    "Application review",
    "A role change was missing its approval record.",
    "The application owner linked the change to the approval ticket.",
    "Review a new role change and confirm the audit record contains both the approver and timestamp.",
  ],
  "network-cloud-review": [
    "Cloud configuration",
    "A temporary project role remained assigned after handover.",
    "The platform owner removed the assignment and documented the end date.",
    "Compare the updated access export with the approved roster.",
  ],
  "iso-27001-readiness": [
    "Audit readiness",
    "The backup procedure had an owner but no recent recovery record.",
    "The operations lead scheduled a recovery exercise.",
    "Review the dated exercise report and record unresolved actions in the risk register.",
  ],
};
export function Report({ service }: { service: keyof typeof examples }) {
  const [title, observation, action, check] = examples[service];
  return (
    <article className="report">
      <p className="kicker">Sample deliverable</p>
      <h2>{title}</h2>
      <small>Fictional example · Open for verification</small>
      <dl>
        {[
          ["Observation", observation],
          ["Corrective action", action],
          ["Evidence needed", check],
        ].map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <button className="more" onClick={() => window.print()}>
        Print or save example as PDF ↓
      </button>
    </article>
  );
}
