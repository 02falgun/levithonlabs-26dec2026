"use client";

import { useEffect, useRef, useState } from "react";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

export default function OdometerCounter({
  value,
  suffix = "",
  className = "",
  suffixClassName = "",
  durationMs = 1500,
}: {
  value: number;
  suffix?: string;
  className?: string;
  suffixClassName?: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const chars = String(value).split("");

  return (
    <span
      ref={ref}
      className={`inline-flex items-baseline tabular-nums leading-none ${className}`}
      aria-label={`${value}${suffix}`}
    >
      <span className="inline-flex items-baseline" aria-hidden="true">
        {chars.map((ch, idx) => {
          const target = Number.parseInt(ch, 10);
          if (Number.isNaN(target)) {
            return <span key={idx}>{ch}</span>;
          }
          return (
            <span
              key={idx}
              className="inline-block overflow-hidden align-bottom"
              style={{ height: "1.05em", lineHeight: "1.05em" }}
            >
              <span
                className="flex flex-col will-change-transform"
                style={{
                  transform: active
                    ? `translateY(-${target * 10}%)`
                    : "translateY(0%)",
                  transition: `transform ${Math.round(durationMs * 0.85)}ms cubic-bezier(0.45, 0.05, 0.25, 1) ${idx * 110}ms`,
                }}
              >
                {DIGITS.map((d) => (
                  <span
                    key={d}
                    className="block text-center"
                    style={{ height: "1.05em", lineHeight: "1.05em" }}
                  >
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
      {suffix && (
        <span aria-hidden="true" className={suffixClassName}>
          {suffix}
        </span>
      )}
    </span>
  );
}
