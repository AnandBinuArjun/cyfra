import React from "react";

export type StatusTone = "neutral" | "crimson" | "blue" | "navy" | "amber";

export interface StatusChipProps {
  tone?: StatusTone;
  children: React.ReactNode;
  className?: string;
}

const CHIP_STYLES: Record<StatusTone, string> = {
  neutral: "bg-[#F5F7FA] text-[#334155] border-[#E2E8F0]",
  crimson: "bg-[#FFF1F2] text-[#9F1239] border-[#FECDD3]",
  blue: "bg-[#EFF6FF] text-[#1E40AF] border-[#BFDBFE]",
  navy: "bg-[#091426] text-white border-[#091426]",
  amber: "bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]",
};

export function StatusChip({ tone = "neutral", children, className = "" }: StatusChipProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide",
        CHIP_STYLES[tone],
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
