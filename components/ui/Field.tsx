import React, { forwardRef } from "react";
import { twMerge } from "tailwind-merge";

export const controlClasses =
  "block w-full rounded-control border border-line-strong bg-surface px-3.5 text-[15px] text-ink placeholder:text-ink-subtle shadow-card transition-colors hover:border-ink/30 focus:border-brand-600 focus:outline-none focus-visible:outline-none focus:ring-4 focus:ring-brand-600/15 disabled:cursor-not-allowed disabled:opacity-60 aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus:ring-red-500/15";

export const Input = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type = "text", ...props }, ref) => (
    <input ref={ref} type={type} className={twMerge(controlClasses, "h-11", className)} {...props} />
  )
);
Input.displayName = "Input";

export const Textarea = forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} className={twMerge(controlClasses, "min-h-[140px] py-3 leading-relaxed", className)} {...props} />
  )
);
Textarea.displayName = "Textarea";

interface FieldProps {
  id: string;
  label: string;
  hint?: React.ReactNode;
  error?: string;
  optional?: boolean;
  counter?: React.ReactNode;
  children: React.ReactNode;
}

/** Label + control + hint/error. Controls should set aria-describedby={`${id}-desc`}. */
const Field: React.FC<FieldProps> = ({ id, label, hint, error, optional, counter, children }) => (
  <div className="space-y-1.5 pb-1">
    <div className="flex items-baseline justify-between gap-3">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {optional && <span className="ml-1.5 font-normal text-ink-subtle">Optional</span>}
      </label>
      {counter && <span className="text-xs tabular-nums text-ink-subtle">{counter}</span>}
    </div>
    {children}
    <div id={`${id}-desc`} className="min-h-[1.25rem] text-[13px]">
      {error ? (
        <p role="alert" className="text-red-600">
          {error}
        </p>
      ) : hint ? (
        <p className="text-ink-subtle">{hint}</p>
      ) : null}
    </div>
  </div>
);

export default Field;
