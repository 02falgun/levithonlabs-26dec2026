"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    if (!prefersReducedMotion) {
      // Exact Hapto smooth-scroll configuration (lerp 0.1, exponential easing)
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      });

      lenis.on("scroll", ScrollTrigger.update);
      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      // 1. Crisp hero entrance sequence (staggered upward settle)
      const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero-enter]");
      if (heroItems.length) {
        gsap.fromTo(
          heroItems,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform",
          },
        );
      }

      // 2. Section index hairline scale-in (spring-like feel)
      gsap.utils.toArray<HTMLElement>("[data-index-line]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0.15, opacity: 0.4, transformOrigin: "left center" },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.55,
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          },
        );
      });

      // 3. Scroll-reveal cards with grouped stagger when inside a row
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el, idx) => {
        const delayAttr = el.dataset.revealDelay;
        const delay = delayAttr ? Number.parseFloat(delayAttr) : (idx % 4) * 0.06;
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      // 4. Subtle scroll-linked parallax on full-bleed background images
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number.parseFloat(el.dataset.parallax ?? "40");
        gsap.fromTo(
          el,
          { y: -amount * 0.35, scale: 1.06 },
          {
            y: amount * 0.65,
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    });

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 250);
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
      ctx.revert();
      if (rafCallback) {
        gsap.ticker.remove(rafCallback);
      }
      lenis?.destroy();
    };
  }, [pathname]);

  return null;
}
