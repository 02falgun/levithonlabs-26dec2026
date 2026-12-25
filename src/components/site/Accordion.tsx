"use client";

import { useState } from "react";

export default function Accordion({
  title,
  content,
}: {
  title: string;
  content: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`accordion ${open ? "active" : ""}`}>
      <button
        type="button"
        className="accordion-header"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{title}</span>
        <svg className="accordion-icon shrink-0" viewBox="0 0 12 12" fill="none">
          <path
            className="accordion-icon-vertical-line"
            d="M6 1V11"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M1 6H11"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <div className="accordion-content">
        <p>{content}</p>
      </div>
    </div>
  );
}
