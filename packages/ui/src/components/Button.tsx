import React from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "link";
export type ButtonSize = "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#B51235] text-white hover:bg-[#960E2B] focus-visible:outline-[#B51235] border border-transparent shadow-xs",
  secondary:
    "bg-[#1755B8] text-white hover:bg-[#124494] focus-visible:outline-[#1755B8] border border-transparent shadow-xs",
  outline:
    "bg-white text-[#091426] border border-[#CBD5E1] hover:border-[#091426] hover:bg-[#F5F7FA] focus-visible:outline-[#1755B8]",
  link: "bg-transparent text-[#1755B8] hover:underline focus-visible:outline-[#1755B8] px-1 border border-transparent",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "min-h-[44px] px-5 py-2.5 text-sm",
  lg: "min-h-[48px] px-6 py-3 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const isDisabled = Boolean(disabled || loading);

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-[6px] font-semibold transition-colors duration-150",
        "focus-visible:outline-2 focus-visible:outline-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-60",
        VARIANT_CLASSES[variant],
        variant === "link" ? "min-h-[44px]" : SIZE_CLASSES[size],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      ) : null}
      <span>{children}</span>
    </button>
  );
}
