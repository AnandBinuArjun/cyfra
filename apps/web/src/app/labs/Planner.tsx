"use client";
import { useState } from "react";
const plans = [
  [
    "Cloud access",
    "List cloud accounts and owners",
    "Review privileged roles",
    "Record exceptions and expiry dates",
    "Schedule an independent access review",
  ],
  [
    "Incident response",
    "Name the incident lead and deputy",
    "Agree a backup communication channel",
    "List evidence custodians",
    "Schedule a tabletop exercise and debrief",
  ],
  [
    "Audit evidence",
    "Define the review period",
    "Assign control owners",
    "Collect dated approvals",
    "Check for missing records",
  ],
  [
    "Release review",
    "Identify changed components",
    "List roles and test environments",
    "Confirm written scope",
    "Reserve a retest window",
  ],
  [
    "Privacy inventory",
    "List collection points and purposes",
    "Name the owner of each record",
    "Document storage and recipients",
    "Check deletion and request handling",
  ],
] as const;
export function Planner({ initial }: { initial: number }) {
  const [index, choose] = useState(initial);
  const [done, tick] = useState<string[]>([]);
  const [heading, ...tasks] = plans[index]!;
  const count = tasks.filter((t) => done.includes(t)).length;
  function download() {
    const lines = [
      heading,
      ...tasks.map((t) => (done.includes(t) ? "[x] " : "[ ] ") + t),
    ];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([lines.join("\n")], { type: "text/plain" }),
    );
    a.download = "CYFRA-plan.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  return (
    <section className="frame example planner">
      <div>
        <p className="kicker">Local planning tool</p>
        <h2>Build a checklist</h2>
        <p>
          Choose a goal. Mark the work you have completed and download the
          remaining steps with your progress. Your choices reset when you reload
          the page.
        </p>
        <label>
          Goal
          <select
            value={index}
            onChange={(e) => choose(Number(e.target.value))}
          >
            {plans.map(([title], i) => (
              <option key={title} value={i}>
                {title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <article>
        <p className="kicker" aria-live="polite">
          {count} of {tasks.length} complete
        </p>
        <progress
          max={tasks.length}
          value={count}
          aria-label="Tasks completed"
        />
        {tasks.map((t) => (
          <label key={t}>
            <input
              type="checkbox"
              checked={done.includes(t)}
              onChange={(e) =>
                tick(
                  e.target.checked ? [...done, t] : done.filter((v) => v !== t),
                )
              }
            />
            {t}
          </label>
        ))}
        <button onClick={download}>Download checklist ↓</button>
      </article>
    </section>
  );
}
