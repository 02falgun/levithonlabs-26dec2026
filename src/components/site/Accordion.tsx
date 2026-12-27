"use client";

import { useState } from "react";

export default function Accordion({
  title,
  content,
  index,
  defaultOpen = false,
}: {
  title: string;
  content: string;
  index?: number;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const label = index !== undefined ? `/ ${String(index + 1).padStart(2, "0")}` : null;

  return (
    <div className={`accordion ${open ? "active" : ""}`}>
      <button
        type="button"
        className="accordion-header"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <div className="flex items-baseline gap-4 min-w-0">
          {label && (
            <span className="text-xs font-medium text-[var(--hp-muted)] tabular-nums shrink-0">
              {label}
            </span>
          )}
          <span className="leading-snug">{title}</span>
        </div>
        <span className="accordion-icon inline-flex items-center justify-center shrink-0">
          <svg className="size-3.5" viewBox="0 0 12 12" fill="none">
            <path
              d="M6 1V11M1 6H11"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </button>
      <div className="accordion-content">
        <p className="text-[15px] leading-relaxed text-[var(--hp-body)]">{content}</p>
      </div>
    </div>
  );
}
