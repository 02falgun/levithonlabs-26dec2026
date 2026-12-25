"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import config from "@/config/config.json";
import menu from "@/config/menu.json";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const { navigation_button, settings, site } = config;
  const widthPx = site.logo_width.replace("px", "");
  const heightPx = site.logo_height.replace("px", "");

  return (
    <header
      className={`header z-50 w-full transition-all duration-300 ${
        settings.sticky_header ? "fixed top-0" : ""
      }`}
    >
      <nav className="navbar container relative z-30">
        {/* Adaptive Dark/Light Logo */}
        <div className="order-0">
          <Link href="/" className="navbar-brand inline-block">
            <img
              src={site.logo}
              className="logo-dark w-auto"
              width={widthPx}
              height={heightPx}
              alt={site.title}
              decoding="async"
              fetchPriority="high"
              style={{ height: `${heightPx}px`, width: "auto" }}
            />
            <img
              src="/images/logo-light.svg"
              className="logo-light w-auto"
              width={widthPx}
              height={heightPx}
              alt={site.title}
              decoding="async"
              fetchPriority="high"
              style={{ height: `${heightPx}px`, width: "auto" }}
            />
          </Link>
        </div>

        {/* Mobile menu toggler */}
        <input
          id="nav-toggle"
          type="checkbox"
          className="peer hidden"
          checked={menuOpen}
          onChange={(e) => setMenuOpen(e.target.checked)}
        />
        <div className="order-3 flex items-center gap-2 lg:hidden">
          <ThemeToggle className="size-11" />
          <label
            htmlFor="nav-toggle"
            className="cursor-pointer flex items-center text-white bg-dark/10 backdrop-blur-lg size-11 rounded-xl justify-center"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? (
              <svg className="h-5 fill-current" viewBox="0 0 20 20">
                <title>Menu Close</title>
                <polygon
                  points="11 9 22 9 22 11 11 11 11 22 9 22 9 11 -2 11 -2 9 9 9 9 -2 11 -2"
                  transform="rotate(45 10 10)"
                />
              </svg>
            ) : (
              <svg className="h-5 fill-current" viewBox="0 0 20 20">
                <title>Menu Open</title>
                <path d="M0 3h20v2H0V3z m0 6h20v2H0V9z m0 6h20v2H0V0z" />
              </svg>
            )}
          </label>
        </div>

        {/* Nav Links */}
        <ul
          id="nav-menu"
          className={`navbar-nav order-3 ${
            menuOpen ? "flex flex-col" : "hidden"
          } lg:flex lg:flex-row w-full py-6 max-lg:mt-5 lg:order-1 lg:w-auto lg:gap-x-2 lg:py-0 xl:gap-x-8 bg-light/95 lg:bg-dark/30 backdrop-blur-lg rounded-2xl lg:rounded-full lg:corner-squircle px-6`}
        >
          {menu.main.map((item) => {
            const active =
              item.url === "/"
                ? pathname === "/"
                : pathname === item.url || pathname.startsWith(`${item.url}/`);
            return (
              <li key={item.url} className="nav-item">
                <Link
                  href={item.url}
                  className={`nav-link block ${active ? "active text-primary" : ""}`}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
          {navigation_button.enable && (
            <li className="pt-4 inline-block lg:hidden">
              <Link className="btn-outline btn-sm" href={navigation_button.link}>
                {navigation_button.label}
              </Link>
            </li>
          )}
        </ul>

        {/* Desktop Theme Toggle + CTA */}
        <div className="order-1 ml-auto hidden lg:flex items-center gap-3 lg:order-2 lg:ml-0">
          <ThemeToggle />
          {navigation_button.enable && (
            <Link className="btn btn-primary" href={navigation_button.link}>
              {navigation_button.label}
            </Link>
          )}
        </div>
      </nav>

      {/* Expanded mobile menu background */}
      <div
        className="bg-dark/50 backdrop-blur-sm -z-10"
        id="nav-menu-bg"
        style={{ height: menuOpen ? "100vh" : "0px" }}
      />
    </header>
  );
}
