"use client";
import { useState } from "react";
export function Walkthrough({ steps }: { steps: string[] }) {
  const [step, pick] = useState(0);
  return (
    <div className="walk">
      <p className="kicker">Illustrative workflow</p>
      <h2>{steps[0]}</h2>
      <div className="steps">
        {["Review", "Decide", "Verify"].map((s, i) => (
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
  );
}
