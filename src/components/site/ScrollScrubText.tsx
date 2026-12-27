"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollScrubText({
  primaryText,
  secondaryText,
  className = "",
}: {
  primaryText: string;
  secondaryText: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const chars = el.querySelectorAll<HTMLElement>("[data-scrub-char]");
      if (!chars.length) return;

      gsap.fromTo(
        chars,
        { opacity: 0.28 },
        {
          opacity: 1,
          stagger: 0.02,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            end: "bottom 48%",
            scrub: 0.6,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const renderWords = (text: string, isSecondary: boolean) =>
    text.split(" ").map((word, wIdx, arr) => (
      <span key={`${isSecondary ? "s" : "p"}-${wIdx}`} className="inline-block whitespace-nowrap">
        {word.split("").map((char, cIdx) => (
          <span
            key={`${wIdx}-${cIdx}`}
            data-scrub-char
            className={isSecondary ? "text-[var(--hp-muted)]" : "text-[var(--hp-ink)]"}
          >
            {char}
          </span>
        ))}
        {wIdx < arr.length - 1 && <span>&nbsp;</span>}
      </span>
    ));

  return (
    <h2 ref={containerRef} className={className} aria-label={`${primaryText} ${secondaryText}`}>
      <span aria-hidden="true">
        {renderWords(primaryText, false)}{" "}
        {renderWords(secondaryText, true)}
      </span>
    </h2>
  );
}
