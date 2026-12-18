import React from "react";

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}

export function FormField({
  id,
  label,
  required = false,
  hint,
  error,
  children,
}: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-[#091426]">
        {label}
        {required ? (
          <span className="ml-1 text-[#B51235]" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {hint ? (
        <p id={hintId} className="text-xs text-[#475569]">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={errorId} role="alert" className="text-xs font-medium text-[#B51235]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const INPUT_BASE =
  "w-full min-h-[44px] rounded-[8px] border bg-white px-3.5 py-2.5 text-sm text-[#091426] placeholder:text-[#64748B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1755B8]";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function Input({ hasError = false, className = "", ...props }: InputProps) {
  return (
    <input
      aria-invalid={hasError || undefined}
      className={[
        INPUT_BASE,
        hasError ? "border-[#B51235]" : "border-[#CBD5E1] hover:border-[#94A3B8]",
        className,
      ].join(" ")}
      {...props}
    />
  );
}

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export function Textarea({ hasError = false, className = "", ...props }: TextareaProps) {
  return (
    <textarea
      aria-invalid={hasError || undefined}
      className={[
        INPUT_BASE,
        "min-h-[112px] resize-y",
        hasError ? "border-[#B51235]" : "border-[#CBD5E1] hover:border-[#94A3B8]",
        className,
      ].join(" ")}
      {...props}
    />
  );
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export function Select({ hasError = false, className = "", children, ...props }: SelectProps) {
  return (
    <select
      aria-invalid={hasError || undefined}
      className={[
        INPUT_BASE,
        hasError ? "border-[#B51235]" : "border-[#CBD5E1] hover:border-[#94A3B8]",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </select>
  );
}

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: React.ReactNode;
  error?: string;
}

export function Checkbox({ id, label, error, className = "", ...props }: CheckboxProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="inline-flex cursor-pointer items-start gap-3 text-sm text-[#334155]">
        <input
          id={id}
          type="checkbox"
          aria-invalid={Boolean(error) || undefined}
          className={[
            "mt-0.5 h-5 w-5 shrink-0 rounded border-[#CBD5E1] accent-[#1755B8]",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8]",
            className,
          ].join(" ")}
          {...props}
        />
        <span className="leading-relaxed">{label}</span>
      </label>
      {error ? (
        <p role="alert" className="text-xs font-medium text-[#B51235]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
