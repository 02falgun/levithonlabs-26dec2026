"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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

  const { site, params } = config;
  const widthPx = site.logo_width.replace("px", "");

  return (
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
          {/* Left Logo (always dark-surface logo since hero & scrolled header are #1B1717/#1D1D1D) */}
          <Link href="/" className="inline-flex items-center shrink-0">
            <img
              src="/images/logo.svg"
              width={widthPx}
              height={36}
              alt={site.title}
              style={{ height: "36px", width: "auto" }}
            />
          </Link>

          {/* Middle Availability & Studio Info (matches Hapto scrolled header) */}
          <div
            className={`hidden lg:flex items-center gap-12 text-xs transition-opacity duration-200 ${
              scrolled || menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <div>
              <div className="flex items-center gap-2 text-[#E2E2E2] font-medium">
                <span className="size-2 rounded-full bg-[#FACC15]" aria-hidden="true" />
                <span>Available for new project</span>
              </div>
              <a
                href={`mailto:${params.footer_email}`}
                className="text-[#919191] hover:text-[#F12602] transition-colors mt-0.5 block"
              >
                {params.footer_email}
              </a>
            </div>
            <div>
              <div className="text-[#E2E2E2] font-medium">
                Janakpurdham, Nepal
              </div>
              <div className="text-[#919191] mt-0.5">
                Sun – Fri, 9:30 AM – 6:30 PM NPT
              </div>
            </div>
          </div>

          {/* Right Controls: Theme toggle + minimal 2-line hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <ThemeToggle className="border-white/15 bg-white/5 text-[#E2E2E2] hover:border-[#F12602] hover:text-[#F12602]" />
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="inline-flex flex-col items-end justify-center gap-1.5 size-10 cursor-pointer group"
            >
              {menuOpen ? (
                <svg className="size-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                </svg>
              ) : (
                <>
                  <span className="block h-[2px] w-7 bg-white group-hover:bg-[#F12602] transition-colors" />
                  <span className="block h-[2px] w-5 bg-white group-hover:w-7 group-hover:bg-[#F12602] transition-all" />
                </>
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Full-width Hapto Dark Navigation Drawer */}
      {menuOpen && (
        <div className="bg-[#1D1D1D] border-t border-white/10">
          <div className="container py-10">
            <div className="grid md:grid-cols-12 gap-10 items-start">
              <div className="md:col-span-7 grid sm:grid-cols-2 gap-x-8 gap-y-2">
                {menu.main.map((item, idx) => {
                  const active =
                    item.url === "/"
                      ? pathname === "/"
                      : pathname === item.url || pathname.startsWith(`${item.url}/`);
                  return (
                    <Link
                      key={item.url}
                      href={item.url}
                      className={`group flex items-baseline justify-between py-3 border-b border-white/10 transition-colors ${
                        active ? "text-[#F12602]" : "text-[#E2E2E2] hover:text-[#F12602]"
                      }`}
                    >
                      <span className="font-secondary text-2xl sm:text-3xl font-bold tracking-tight">
                        {item.name}
                      </span>
                      <span className="text-xs text-[#919191] tabular-nums">
                        / 0{idx + 1}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="md:col-span-5 space-y-6 md:pl-8 md:border-l border-white/10">
                <div>
                  <p className="text-xs uppercase tracking-[0.08em] text-[#919191] mb-3">
                    Services
                  </p>
                  <div className="space-y-2">
                    {SERVICE_LINKS.map((s) => (
                      <Link
                        key={s.url}
                        href={s.url}
                        className="block text-sm text-[#E2E2E2] hover:text-[#F12602] transition-colors"
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="text-xs uppercase tracking-[0.08em] text-[#919191] mb-2">
                    Direct Inquiry
                  </p>
                  <a
                    href={`mailto:${params.footer_email}`}
                    className="block text-base font-semibold text-white hover:text-[#F12602] transition-colors"
                  >
                    {params.footer_email}
                  </a>
                  <p className="text-xs text-[#919191] mt-1">
                    {params.footer_phone} · {params.office_address}
                  </p>
                </div>

                <Link href="/contact" className="btn btn-primary w-full sm:w-auto">
                  Start a project <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
