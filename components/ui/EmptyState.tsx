import React from "react";
import { twMerge } from "tailwind-merge";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, action, className }) => (
  <div
    className={twMerge(
      "flex flex-col items-center rounded-card border border-dashed border-line-strong bg-surface/60 px-6 py-14 text-center",
      className
    )}
  >
    {icon && (
      <div className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-brand-50 text-brand-700 [&>svg]:h-6 [&>svg]:w-6">
        {icon}
      </div>
    )}
    <h2 className="text-lg font-semibold">{title}</h2>
    {description && <p className="mt-1.5 max-w-sm text-sm text-ink-muted">{description}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export default EmptyState;
