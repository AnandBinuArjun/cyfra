import React from "react";

export type AlertTone = "info" | "success" | "warning" | "error";

export interface AlertProps {
  tone?: AlertTone;
  title: string;
  children?: React.ReactNode;
  className?: string;
}

const TONE_STYLES: Record<AlertTone, { wrapper: string; label: string }> = {
  info: {
    wrapper: "border-[#BFDBFE] bg-[#EFF6FF] text-[#091426]",
    label: "Notice",
  },
  success: {
    wrapper: "border-[#A7F3D0] bg-[#ECFDF5] text-[#064E3B]",
    label: "Confirmed",
  },
  warning: {
    wrapper: "border-[#FDE68A] bg-[#FFFBEB] text-[#78350F]",
    label: "Important",
  },
  error: {
    wrapper: "border-[#FECDD3] bg-[#FFF1F2] text-[#881337]",
    label: "Error",
  },
};

export function Alert({ tone = "info", title, children, className = "" }: AlertProps) {
  const styles = TONE_STYLES[tone];
  const role = tone === "error" || tone === "warning" ? "alert" : "status";

  return (
    <div
      role={role}
      className={["rounded-[10px] border p-4 text-sm", styles.wrapper, className].join(" ")}
    >
      <div className="flex items-start gap-2.5">
        <span className="inline-block rounded bg-white/80 px-2 py-0.5 text-xs font-bold uppercase tracking-wide">
          {styles.label}
        </span>
        <div className="flex-1">
          <p className="font-semibold">{title}</p>
          {children ? <div className="mt-1 leading-relaxed">{children}</div> : null}
        </div>
      </div>
    </div>
  );
}
