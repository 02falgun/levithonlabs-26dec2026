"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let destroyLenis: (() => void) | undefined;
    let cleanupGsap: (() => void) | undefined;
    let refreshScrollTrigger: (() => void) | undefined;

    // 1. Lazy-load Lenis smooth scroll when idle so it stays off the critical path
    let idleId: number | undefined;
    let idleTimer: ReturnType<typeof setTimeout> | undefined;

    const loadEnhancements = () => {
      if (cancelled || prefersReducedMotion) return;

      void import("lenis")
        .then(({ default: Lenis }) => {
          if (cancelled) return;
          const lenis = new Lenis({ autoRaf: true });
          destroyLenis = () => lenis.destroy();
        })
        .catch(() => {
          // Graceful fallback to native scrolling
        });

      // 2. Lazy-load GSAP + ScrollTrigger only on pages with showcase elements
      const showcaseEls = document.querySelectorAll("[data-gsap-video-showcase]");
      if (showcaseEls.length > 0) {
        void Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
          .then(([{ default: gsap }, { ScrollTrigger }]) => {
            if (cancelled) return;
            gsap.registerPlugin(ScrollTrigger);
            const mm = gsap.matchMedia();

            showcaseEls.forEach((el) => {
              mm.add("(min-width: 1280px)", () => {
                gsap.set(el, { scale: 0.8, rotationX: 10, top: -250 });
                gsap.to(el, {
                  scrollTrigger: {
                    trigger: el,
                    start: "20% 95%",
                    end: "0% 30%",
                    scrub: true,
                  },
                  scale: 1,
                  rotationX: 0,
                  top: 0,
                  ease: "none",
                });
              });

              mm.add("(max-width: 1279px)", () => {
                gsap.set(el, { scale: 0.8, rotationX: 15 });
                gsap.to(el, {
                  scrollTrigger: {
                    trigger: el,
                    start: "20% 95%",
                    end: "0% 40%",
                    scrub: true,
                  },
                  scale: 1,
                  rotationX: 0,
                  ease: "none",
                });
              });
            });

            refreshScrollTrigger = () => ScrollTrigger.refresh();
            cleanupGsap = () => {
              mm.revert();
              ScrollTrigger.getAll().forEach((st) => st.kill());
            };
          })
          .catch(() => {
            // Leave showcase in its clean default layout if animation chunks fail
          });
      }
    };

    if (!prefersReducedMotion) {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(loadEnhancements, { timeout: 1200 });
      } else {
        idleTimer = setTimeout(loadEnhancements, 200);
      }
    }

    // 3. Optimized particle spore canvases:
    //    - Pauses automatically when tab is hidden or canvas scrolls off-screen
    //    - Scales particle count for mobile & low-core CPUs
    const canvases =
      document.querySelectorAll<HTMLCanvasElement>(".heroSporeCanvas");
    const canvasCleanups: Array<() => void> = [];

    if (!prefersReducedMotion && canvases.length > 0) {
      const isMobile = window.innerWidth < 768;
      const cores = navigator.hardwareConcurrency || 4;
      const particleCount = isMobile ? 18 : cores <= 4 ? 65 : 110;
      const canvasSize = isMobile ? 600 : 800;

      canvases.forEach((canvas) => {
        const ctx = canvas.getContext("2d", { alpha: true });
        if (!ctx) return;
        canvas.width = canvasSize;
        canvas.height = canvasSize;

        const particles = Array.from({ length: particleCount }, () => ({
          x: Math.random() * canvasSize,
          y: Math.random() * canvasSize,
          size: Math.random() * 1.4 + 0.2,
          speedY: -(Math.random() * 0.1 + 0.04),
        }));

        let rafId = 0;
        let inView = true;

        const draw = () => {
          if (!inView || document.hidden) {
            rafId = 0;
            return;
          }
          const isLight =
            document.documentElement.getAttribute("data-theme") === "light";
          ctx.clearRect(0, 0, canvasSize, canvasSize);
          ctx.fillStyle = isLight ? "rgba(234, 122, 36, 0.36)" : "#FFFFFF";
          for (const p of particles) {
            p.y += p.speedY;
            if (p.y < -10) {
              p.y = canvasSize + Math.random() * 10;
              p.x = Math.random() * canvasSize;
            }
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
          rafId = requestAnimationFrame(draw);
        };

        const startLoop = () => {
          if (!rafId && inView && !document.hidden) {
            rafId = requestAnimationFrame(draw);
          }
        };

        const observer = new IntersectionObserver(
          (entries) => {
            inView = entries.some((e) => e.isIntersecting);
            if (inView) startLoop();
          },
          { threshold: 0.01 },
        );
        observer.observe(canvas);

        const onVisibility = () => {
          if (!document.hidden) startLoop();
        };
        document.addEventListener("visibilitychange", onVisibility);

        startLoop();

        canvasCleanups.push(() => {
          observer.disconnect();
          document.removeEventListener("visibilitychange", onVisibility);
          if (rafId) cancelAnimationFrame(rafId);
        });
      });
    }

    // 4. Business Needs staggered desktop indent
    const bnCardsLayout = () => {
      document.querySelectorAll<HTMLElement>("[data-bn-card]").forEach((card) => {
        const num = Number(card.getAttribute("data-bn-card") || "1");
        card.style.marginInline =
          window.innerWidth > 1280 ? `${(num - 1) * 38}px` : "0px";
      });
    };
    bnCardsLayout();

    // 5. Starred Feature box stars
    document.querySelectorAll<HTMLElement>("[data-is-starred]").forEach((el) => {
      el.style.display =
        el.getAttribute("data-is-starred") === "true" ? "block" : "none";
    });

    // 6. Header hide/reveal on scroll
    const header = document.querySelector(".header");
    const navToggle = document.getElementById(
      "nav-toggle",
    ) as HTMLInputElement | null;
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      if (!header) return;
      if (navToggle?.checked) {
        header.classList.remove("hide");
        lastScrollY = window.scrollY;
        return;
      }
      if (window.scrollY > 200) {
        if (window.scrollY < lastScrollY) header.classList.remove("hide");
        else header.classList.add("hide");
      } else {
        header.classList.remove("hide");
      }
      lastScrollY = window.scrollY;
    };

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      bnCardsLayout();
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => refreshScrollTrigger?.(), 250);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelled = true;
      if (
        idleId !== undefined &&
        typeof window.cancelIdleCallback === "function"
      ) {
        window.cancelIdleCallback(idleId);
      }
      clearTimeout(idleTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
      canvasCleanups.forEach((fn) => fn());
      cleanupGsap?.();
      destroyLenis?.();
    };
  }, [pathname]);

  return null;
}
