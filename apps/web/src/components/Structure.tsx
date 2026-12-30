"use client";
import { useState } from "react";
const layers = [
  ["Guard", "Review a system, assign a fix and verify it."],
  ["Technologies", "Translate recurring engineering problems into software projects."],
  ["Academy", "Teach engineers to review their own work in isolated labs."],
  ["Labs", "Share planning tools and examples for teams to adapt."],
];
export function Structure() {
  const [selected, select] = useState(0);
  return (
    <section className="frame example structure">
      <div>
        <p className="kicker">Inside CYFRA</p>
        <h2>How the teams fit together</h2>
        <div className="steps">
          {layers.map(([name], i) => (
            <button key={name} aria-pressed={selected === i} onClick={() => select(i)}>
              {name}
            </button>
          ))}
        </div>
        <p aria-live="polite">{layers[selected]?.[1]}</p>
      </div>
      <div className="model" aria-hidden="true">
        <div>
          {layers.map(([name], i) => (
            <div
              key={name}
              style={{
                transform: `translateZ(${(1.5 - i) * 48}px) translateX(${i === selected ? 36 : 0}px)`,
              }}
              className={selected === i ? "plate active" : "plate"}
            >
              <span>{name}</span>
              <i />
              <i />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
