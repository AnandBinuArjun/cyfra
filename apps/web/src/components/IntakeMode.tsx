"use client";
import { createContext, useContext, useState } from "react";
export const IntakeMode = createContext(true);
export const useIntake = () => useContext(IntakeMode);
export function LocalBrief({ subject, initial = "" }: { subject: string; initial?: string }) {
  const [brief, setBrief] = useState(initial);
  const [saved, setSaved] = useState(false);
  function save() {
    const url = URL.createObjectURL(
      new Blob(
        ["CYFRA — " + subject + "\n\n" + brief + "\n\nLocal draft only. No submission was made."],
        { type: "text/plain;charset=utf-8" },
      ),
    );
    const link = document.createElement("a");
    link.download = "CYFRA-brief.txt";
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    setSaved(true);
  }
  return (
    <section className="brief">
      <p className="kicker">Preview only</p>
      <h3>Prepare your {subject}</h3>
      <p>
        Online requests are paused. Save a draft on this device for later. Nothing is sent or
        booked.
      </p>
      <label>
        Goals, scope and preferred timing
        <textarea
          value={brief}
          onChange={(e) => {
            setBrief(e.target.value);
            setSaved(false);
          }}
          maxLength={2000}
          placeholder="Leave out personal, client and confidential information."
          rows={5}
        />
      </label>
      <button type="button" disabled={!brief.trim()} onClick={save}>
        Download draft
      </button>
      <p role="status">{saved ? "Download requested. No information was submitted." : ""}</p>
    </section>
  );
}
export function IntakeProvider({
  children,
  enabled,
}: {
  children: React.ReactNode;
  enabled: boolean;
}) {
  return <IntakeMode.Provider value={enabled}>{children}</IntakeMode.Provider>;
}
