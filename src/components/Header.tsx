"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaArrowUpRightFromSquare, FaXmark } from "react-icons/fa6";
import ThemeToggle from "@/components/ThemeToggle";
import config from "@/config/config.json";
import menu from "@/config/menu.json";

const SERVICE_LINKS = [
  { name: "Software & App Development", url: "/services/software" },
  { name: "AI Research & Technology", url: "/services/ai" },
  { name: "Multimedia Production", url: "/services/multimedia" },
  { name: "Digital Marketing & Strategy", url: "/services/strategy" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const { site, params } = config;
  const widthPx = site.logo_width.replace("px", "");

  return (
    <>
      <header
        className={`hp-header fixed top-0 left-0 right-0 z-50 w-full ${
          scrolled || menuOpen ? "is-scrolled" : ""
        }`}
      >
        <div className="container">
          <nav
            className="flex items-center justify-between h-[84px] gap-6"
            aria-label="Primary navigation"
          >
            {/* Left Logo (switches cleanly between light and dark modes) */}
            <Link href="/" className="inline-flex items-center shrink-0 rounded-lg">
              <img
                src="/images/logo-light.svg"
                width={widthPx}
                height={36}
                alt={site.title}
                className="logo-for-light"
                style={{ height: "36px", width: "auto" }}
              />
              <img
                src="/images/logo.svg"
                width={widthPx}
                height={36}
                alt={site.title}
                className="logo-for-dark"
                style={{ height: "36px", width: "auto" }}
              />
            </Link>

            {/* Middle Availability & Studio Info */}
            <div
              className={`hidden lg:flex items-center gap-12 text-xs transition-opacity duration-300 ${
                scrolled || menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <div>
                <div className="flex items-center gap-2 text-[var(--hp-ink)] font-medium">
                  <span
                    className="size-2 rounded-full bg-[var(--hp-accent)] hp-dot-pulse"
                    aria-hidden="true"
                  />
                  <span>Available for new project</span>
                </div>
                <a
                  href={`mailto:${params.footer_email}`}
                  className="text-[var(--hp-muted)] hover:text-[var(--hp-accent-text)] hp-link-ease mt-0.5 block"
                >
                  {params.footer_email}
                </a>
              </div>
              <div>
                <div className="text-[var(--hp-ink)] font-medium">
                  Janakpurdham, Nepal
                </div>
                <div className="text-[var(--hp-muted)] mt-0.5">
                  Sun – Fri, 9:30 AM – 6:30 PM NPT
                </div>
              </div>
            </div>

            {/* Right Controls: Theme toggle + matched centered hamburger button */}
            <div className="flex items-center gap-2.5 shrink-0">
              <ThemeToggle className="border-[var(--hp-border)] bg-[var(--hp-surface)] text-[var(--hp-ink)] hover:border-[var(--hp-accent)] hover:text-[var(--hp-accent-text)]" />
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="site-nav-drawer"
                className="inline-flex items-center justify-center rounded-lg border border-[var(--hp-border)] bg-[var(--hp-surface)] text-[var(--hp-ink)] hover:border-[var(--hp-accent)] hover:text-[var(--hp-accent-text)] size-10 shrink-0 cursor-pointer transition-colors group"
              >
                {menuOpen ? (
                  <FaXmark className="size-4.5" aria-hidden="true" />
                ) : (
                  <span className="flex flex-col items-end justify-center gap-1.5" aria-hidden="true">
                    <span className="block h-[2px] w-5 rounded-full bg-current transition-colors" />
                    <span className="block h-[2px] w-3.5 rounded-full bg-current group-hover:w-5 transition-all duration-200" />
                  </span>
                )}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Backdrop Scrim & Floating Rounded Top-Right Navigation Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
        >
          <div
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 bg-[#1F1915]/25 backdrop-blur-[2px] transition-opacity"
          />

          <div
            id="site-nav-drawer"
            className="fixed top-[96px] right-4 left-4 sm:left-auto sm:right-6 lg:right-10 sm:w-[min(640px,calc(100vw-3rem))] max-h-[calc(100vh-116px)] overflow-y-auto bg-[var(--hp-drawer-bg)] border border-[var(--hp-border)] rounded-2xl p-6 sm:p-8 shadow-xl z-50"
          >
            <div className="flex items-center justify-between pb-4 mb-2 border-b border-[var(--hp-border)]">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--hp-muted)]">
                Navigation
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--hp-soft)] text-[var(--hp-ink)] hover:bg-[var(--hp-accent)] hover:text-[var(--hp-accent-on)] text-xs font-semibold transition-colors cursor-pointer"
              >
                <FaXmark className="size-3.5" aria-hidden="true" />
                Close
              </button>
            </div>

            <div className="divide-y divide-[var(--hp-border)]">
              {menu.main.map((item, idx) => {
                const active =
                  item.url === "/"
                    ? pathname === "/"
                    : pathname === item.url || pathname.startsWith(`${item.url}/`);
                return (
                  <Link
                    key={item.url}
                    href={item.url}
                    className={`group flex items-baseline justify-between py-3.5 hp-link-ease ${
                      active
                        ? "text-[var(--hp-accent-text)]"
                        : "text-[var(--hp-ink)] hover:text-[var(--hp-accent-text)]"
                    }`}
                  >
                    <span className="font-secondary text-2xl sm:text-[26px] font-bold tracking-tight">
                      {item.name}
                    </span>
                    <span className="text-xs text-[var(--hp-muted)] tabular-nums">
                      / 0{idx + 1}
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--hp-border)] grid sm:grid-cols-2 gap-6 items-end">
              <div>
                <p className="text-xs uppercase tracking-[0.08em] text-[var(--hp-muted)] mb-2.5">
                  Services
                </p>
                <div className="space-y-1.5">
                  {SERVICE_LINKS.map((s) => (
                    <Link
                      key={s.url}
                      href={s.url}
                      className="block text-sm text-[var(--hp-body)] hover:text-[var(--hp-accent-text)] hp-link-ease"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.08em] text-[var(--hp-muted)] mb-1">
                    Direct Inquiry
                  </p>
                  <a
                    href={`mailto:${params.footer_email}`}
                    className="block text-sm font-semibold text-[var(--hp-ink)] hover:text-[var(--hp-accent-text)] hp-link-ease"
                  >
                    {params.footer_email}
                  </a>
                  <p className="text-xs text-[var(--hp-muted)] mt-0.5">
                    {params.footer_phone}
                  </p>
                </div>
                <Link href="/contact" className="btn btn-primary btn-sm w-full">
                  Start a project
                  <FaArrowUpRightFromSquare className="size-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
