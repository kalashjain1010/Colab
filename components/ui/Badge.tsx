import React from "react";
import { twMerge } from "tailwind-merge";

type Tone = "neutral" | "brand" | "lime" | "success" | "warning";

const tones: Record<Tone, string> = {
  neutral: "bg-ink/[0.05] text-ink-muted ring-ink/[0.06]",
  brand: "bg-brand-50 text-brand-700 ring-brand-600/10",
  lime: "bg-lime-200 text-lime-700 ring-lime-700/10",
  success: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  warning: "bg-amber-50 text-amber-800 ring-amber-600/15",
};

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
  icon?: React.ReactNode;
}

const Badge: React.FC<BadgeProps> = ({ tone = "neutral", icon, className, children, ...props }) => (
  <span
    className={twMerge(
      "inline-flex max-w-full items-center gap-1 truncate rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
      tones[tone],
      className
    )}
    {...props}
  >
    {icon}
    {children}
  </span>
);

export default Badge;
