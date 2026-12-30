"use client";
import { useRef, useState } from "react";

const samples: Record<string, string[][]> = {
  "identity-sentinel": [
    ["Access review", "Finance admin", "Role owner", "Finance"],
    ["Permissions", "Export ledger", "Decision", "Remove access"],
    ["Attestation", "Role updated", "Next review", "Quarterly"],
  ],
  "forensic-nexus": [
    ["Evidence intake", "Disk image 04", "Custodian", "Case lead"],
    ["Transfer", "Lab archive", "Integrity", "Matched"],
    ["Case history", "Handover logged", "Record", "Ready for review"],
  ],
  "cloud-sentinel": [
    ["Cloud inventory", "Storage policy", "Environment", "Development"],
    ["Baseline", "Sharing rule", "Action", "Restrict access"],
    ["Configuration", "Policy updated", "Review", "Baseline met"],
  ],
  aegis: [
    ["Alert queue", "Sign-in alert", "Source", "Identity service"],
    ["Triage", "Session review", "Assigned to", "Duty analyst"],
    ["Resolution", "Access restored", "Case status", "Closed"],
  ],
  cybertrace: [
    ["Event timeline", "Login received", "Source", "Gateway"],
    ["Correlation", "Device matched", "Evidence", "Session log"],
    ["Case notes", "Timeline saved", "Open question", "User intent"],
  ],
  "nexus-os": [
    ["Workspace", "Finance", "Scope", "Monthly reports"],
    ["Permissions", "Reporting role", "Access", "Read only"],
    ["Review", "Access confirmed", "Next check", "Month end"],
  ],
};
const labels = ["Review", "Decide", "Verify"];
export function Walkthrough({
  steps,
  id,
  name,
}: {
  steps: string[];
  id: string;
  name: string;
}) {
  const [step, pick] = useState(0);
  const start = useRef(0);
  const rows = samples[id]!;
  const row = rows[step]!;
  return (
    <>
      <div className="walk">
        <p className="kicker">Illustrative workflow</p>
        <h2>{steps[0]}</h2>
        <div className="steps">
          {labels.map((s, i) => (
            <button key={s} onClick={() => pick(i)} aria-pressed={step === i}>
              0{i + 1} · {s}
            </button>
          ))}
        </div>
        <p aria-live="polite">{steps[step + 1]}</p>
        <noscript>
          <ol>
            {steps.slice(2).map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </noscript>
      </div>
      <div
        className="console-view"
        onTouchStart={(e) => {
          start.current = e.touches[0]!.clientX;
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0]!.clientX - start.current;
          if (Math.abs(dx) > 55)
            pick(Math.min(2, Math.max(0, step - Math.sign(dx))));
        }}
      >
        <div>
          <strong>{name}</strong>
          <span>Sample data</span>
        </div>
        <section key={step}>
          <h3>{row[0]}</h3>
          <div className="console-progress" aria-hidden="true">
            {labels.map((l, i) => (
              <i key={l} data-active={i <= step} />
            ))}
          </div>
          <dl>
            <div>
              <dt>Record</dt>
              <dd>{row[1]}</dd>
            </div>
            <div>
              <dt>{row[2]}</dt>
              <dd>{row[3]}</dd>
            </div>
          </dl>
        </section>
        <ol>
          {rows.map((r, i) => (
            <li key={r[0]} aria-current={i === step ? "step" : undefined}>
              <span>{i < step ? "✓" : "0" + (i + 1)}</span>
              {r[0]}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
