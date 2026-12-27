"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import config from "@/config/config.json";
import menu from "@/config/menu.json";

const SERVICE_LINKS = [
  {
    name: "Software & App Development",
    desc: "Web platforms, mobile apps, SaaS & APIs",
    url: "/services/software",
  },
  {
    name: "AI Research & Technology",
    desc: "LLMs, agents, RAG & computer vision",
    url: "/services/ai",
  },
  {
    name: "Multimedia Production",
    desc: "Brand films, photography & visual identity",
    url: "/services/multimedia",
  },
  {
    name: "Digital Marketing & Strategy",
    desc: "SEO, content engines & analytics",
    url: "/services/strategy",
  },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const { navigation_button, settings, site } = config;
  const widthPx = site.logo_width.replace("px", "");
  const heightPx = "38";

  return (
    <header
      className={`ll-header z-50 w-full ${
        settings.sticky_header ? "fixed top-0 left-0 right-0" : "relative"
      }`}
    >
      {/* Top accent strip (warm light-orange brand line) */}
      <div className="h-[3px] w-full bg-linear-to-r from-[#FDBA74] via-[#F28430] to-[#FDBA74]" />

      <div className="container">
        <nav
          className="flex items-center justify-between h-[72px] gap-4"
          aria-label="Primary navigation"
        >
          {/* Adaptive Logo */}
          <Link href="/" className="inline-flex items-center shrink-0">
            <img
              src="/images/logo-light.svg"
              className="logo-for-light w-auto"
              width={widthPx}
              height={heightPx}
              alt={site.title}
              style={{ height: `${heightPx}px`, width: "auto" }}
            />
            <img
              src="/images/logo.svg"
              className="logo-for-dark w-auto"
              width={widthPx}
              height={heightPx}
              alt={site.title}
              style={{ height: `${heightPx}px`, width: "auto" }}
            />
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-1">
            {menu.main.map((item) => {
              const active =
                item.url === "/"
                  ? pathname === "/"
                  : pathname === item.url || pathname.startsWith(`${item.url}/`);

              if (item.url === "/services") {
                return (
                  <li
                    key={item.url}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={item.url}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[15px] font-medium transition-colors ${
                        active
                          ? "text-[var(--ll-orange)]"
                          : "text-[var(--ll-ink)] hover:text-[var(--ll-teal)]"
                      }`}
                    >
                      {item.name}
                      <svg
                        className={`size-3.5 transition-transform duration-150 ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </Link>

                    {servicesOpen && (
                      <div className="absolute left-0 top-full pt-2 w-80 z-50">
                        <div className="ll-card p-2 shadow-xl">
                          {SERVICE_LINKS.map((s) => (
                            <Link
                              key={s.url}
                              href={s.url}
                              className="block rounded-lg px-3.5 py-2.5 hover:bg-[var(--ll-mist)] transition-colors group"
                            >
                              <div className="text-sm font-semibold text-[var(--ll-ink)] group-hover:text-[var(--ll-teal)]">
                                {s.name}
                              </div>
                              <div className="text-xs text-[var(--ll-muted)] mt-0.5">
                                {s.desc}
                              </div>
                            </Link>
                          ))}
                          <div className="mt-1 pt-2 border-t border-[var(--ll-border)] px-3.5 pb-1">
                            <Link
                              href="/services"
                              className="text-xs font-semibold text-[var(--ll-orange)] hover:underline"
                            >
                              View all services →
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.url}>
                  <Link
                    href={item.url}
                    className={`inline-block px-3.5 py-2 rounded-lg text-[15px] font-medium transition-colors ${
                      active
                        ? "text-[var(--ll-orange)]"
                        : "text-[var(--ll-ink)] hover:text-[var(--ll-teal)]"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop Right Utilities */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <ThemeToggle />
            {navigation_button.enable && (
              <Link
                href={navigation_button.link}
                className="btn btn-primary btn-sm px-5 py-2.5"
              >
                {navigation_button.label}
              </Link>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="inline-flex items-center justify-center size-10 rounded-lg border border-[var(--ll-border)] bg-[var(--ll-mist)] text-[var(--ll-ink)] cursor-pointer"
            >
              {menuOpen ? (
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                </svg>
              ) : (
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[var(--ll-border)] bg-[var(--ll-surface)] shadow-xl">
          <div className="container py-5 space-y-1">
            {menu.main.map((item) => {
              const active =
                item.url === "/"
                  ? pathname === "/"
                  : pathname === item.url || pathname.startsWith(`${item.url}/`);
              return (
                <Link
                  key={item.url}
                  href={item.url}
                  className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                    active
                      ? "bg-[var(--ll-mist)] text-[var(--ll-orange)]"
                      : "text-[var(--ll-ink)] hover:bg-[var(--ll-mist)]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <div className="pl-3 pt-1 pb-2 space-y-1">
              {SERVICE_LINKS.map((s) => (
                <Link
                  key={s.url}
                  href={s.url}
                  className="block px-3 py-1.5 text-sm text-[var(--ll-muted)] hover:text-[var(--ll-teal)]"
                >
                  {s.name}
                </Link>
              ))}
            </div>
            {navigation_button.enable && (
              <div className="pt-3">
                <Link
                  href={navigation_button.link}
                  className="btn btn-primary w-full"
                >
                  {navigation_button.label}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
