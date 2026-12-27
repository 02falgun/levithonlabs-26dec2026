"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import type { FaqSection as FaqSectionType } from "@/types";

export default function FaqAccordionList({
  items,
}: {
  items: FaqSectionType["items"];
}) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div>
      {items.map((item, idx) => {
        const open = openIdx === idx;
        const label = `/ ${String(idx + 1).padStart(2, "0")}`;
        return (
          <div key={item.question} className={`accordion ${open ? "active" : ""}`}>
            <button
              type="button"
              className="accordion-header"
              aria-expanded={open}
              onClick={() => setOpenIdx(open ? -1 : idx)}
            >
              <div className="flex items-baseline gap-4 min-w-0">
                <span className="text-xs font-medium text-[var(--hp-muted)] tabular-nums shrink-0">
                  {label}
                </span>
                <span className="leading-snug">{item.question}</span>
              </div>
              <span className="accordion-icon inline-flex items-center justify-center shrink-0">
                <FaChevronDown className="size-3.5" aria-hidden="true" />
              </span>
            </button>
            <div className="accordion-body">
              <div className="accordion-body-inner">
                <p className="text-[15px] leading-relaxed text-[var(--hp-body)]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
