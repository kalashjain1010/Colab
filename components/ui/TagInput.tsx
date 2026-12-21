"use client";

import React, { forwardRef, useState } from "react";
import { LuPlus, LuX } from "react-icons/lu";
import { twMerge } from "tailwind-merge";
import { controlClasses } from "./Field";

interface TagInputProps {
  id: string;
  value: string[];
  onChange: (tags: string[]) => void;
  onBlur?: () => void;
  max: number;
  maxLength?: number;
  suggestions?: string[];
  invalid?: boolean;
  describedBy?: string;
  placeholder?: string;
}

const TagInput = forwardRef<HTMLInputElement, TagInputProps>(
  ({ id, value, onChange, onBlur, max, maxLength = 24, suggestions = [], invalid, describedBy, placeholder }, ref) => {
    const [draft, setDraft] = useState("");
    const full = value.length >= max;

    const add = (raw: string) => {
      const tag = raw.trim().replace(/\s+/g, " ").slice(0, maxLength);
      if (!tag || full || value.some((t) => t.toLowerCase() === tag.toLowerCase())) return;
      onChange([...value, tag]);
    };

    const remove = (tag: string) => onChange(value.filter((t) => t !== tag));

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" || e.key === ",") {
        e.preventDefault();
        add(draft);
        setDraft("");
      } else if (e.key === "Backspace" && !draft && value.length) {
        remove(value[value.length - 1]!);
      }
    };

    const remaining = suggestions.filter((s) => !value.some((t) => t.toLowerCase() === s.toLowerCase()));

    return (
      <div>
        <div
          className={twMerge(
            controlClasses,
            "flex min-h-[2.75rem] flex-wrap items-center gap-1.5 px-2 py-1.5 focus-within:border-brand-600 focus-within:ring-4 focus-within:ring-brand-600/15",
            invalid && "border-red-500"
          )}
        >
          <ul className="contents" aria-label="Selected skills">
            {value.map((tag) => (
              <li key={tag} className="inline-flex h-7 items-center gap-1 rounded-full bg-ink pl-2.5 pr-1 text-[13px] font-medium text-white">
                {tag}
                <button
                  type="button"
                  onClick={() => remove(tag)}
                  aria-label={`Remove ${tag}`}
                  className="grid h-5 w-5 place-items-center rounded-full hover:bg-white/20"
                >
                  <LuX className="h-3 w-3" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
          <input
            ref={ref}
            id={id}
            value={draft}
            disabled={full}
            onChange={(e) => {
              const v = e.target.value;
              if (v.endsWith(",")) {
                add(v.slice(0, -1));
                setDraft("");
              } else setDraft(v);
            }}
            onKeyDown={onKeyDown}
            onBlur={() => {
              if (draft) {
                add(draft);
                setDraft("");
              }
              onBlur?.();
            }}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            placeholder={full ? `Up to ${max} skills` : value.length ? "Add another…" : placeholder}
            className="h-7 min-w-[8rem] flex-1 border-0 bg-transparent px-1.5 text-[15px] placeholder:text-ink-subtle focus:outline-none focus-visible:outline-none disabled:cursor-not-allowed"
          />
        </div>
        {remaining.length > 0 && !full && (
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-ink-subtle">Suggestions:</span>
            {remaining.slice(0, 6).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => add(s)}
                className="inline-flex h-7 items-center gap-1 rounded-full bg-paper px-2.5 text-xs font-medium text-ink-muted ring-1 ring-inset ring-line-strong hover:text-ink hover:ring-ink/30"
              >
                <LuPlus className="h-3 w-3" aria-hidden="true" />
                {s}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }
);
TagInput.displayName = "TagInput";

export default TagInput;
