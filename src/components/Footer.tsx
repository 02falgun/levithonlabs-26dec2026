import Link from "next/link";
import config from "@/config/config.json";
import menu from "@/config/menu.json";
import { plainText } from "@/lib/content";

export default function Footer() {
  const telHref = `tel:${config.params.footer_phone.replace(/\s+/g, "")}`;

  return (
    <footer className="section pb-0 relative overflow-hidden">
      <div className="container pb-10">
        <div className="flex lg:justify-between flex-wrap gap-x-10 gap-y-10">
          {/* Column 1 - Logo & Contact */}
          <div className="max-w-95 mb-12 lg:mb-20 text-base text-text">
            <Link href="/" className="inline-block">
              <img
                src="/images/logo.svg"
                width={188}
                height={45}
                className="logo-dark h-11 w-auto"
                alt="Levithon Labs"
                loading="lazy"
                decoding="async"
              />
              <img
                src="/images/logo-light.svg"
                width={188}
                height={45}
                className="logo-light h-11 w-auto"
                alt="Levithon Labs"
                loading="lazy"
                decoding="async"
              />
            </Link>
            <p className="mt-6 text-text-dark leading-relaxed">
              {config.params.footer_tagline}
            </p>
            <p className="mt-5 text-sm text-text-dark">
              {config.params.office_address}
              <br />
              {config.params.working_hours}
            </p>
            <a
              className="link mt-5 inline-block underline text-white hover:text-primary transition-colors"
              href={`mailto:${config.params.footer_email}`}
            >
              {config.params.footer_email}
            </a>
            <a
              className="link mt-2.5 block text-text hover:text-white transition-colors"
              href={telHref}
            >
              {config.params.footer_phone}
            </a>
          </div>

          {/* Column 2 - Company */}
          <div>
            <h3 className="footer-label">{menu.footer_col_1_title}</h3>
            <ul>
              {menu.footer_primary.map((item) => (
                <li key={item.url} className="mb-5">
                  <Link href={item.url} className="footer-link">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Explore */}
          <div>
            <h3 className="footer-label">{menu.footer_col_2_title}</h3>
            <ul>
              {menu.footer_resource.map((item) => (
                <li key={item.url} className="mb-5">
                  <Link href={item.url} className="footer-link">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Legal */}
          <div>
            <h3 className="footer-label">{menu.footer_col_3_title}</h3>
            <ul>
              {menu.footer_legal.map((item) => (
                <li key={item.url} className="mb-5">
                  <Link href={item.url} className="footer-link">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Area */}
      <hr className="h-px bg-linear-to-r from-transparent from-25% via-white/50 to-75% to-transparent border-0" />
      <div className="container py-7">
        <div className="flex justify-between lg:items-center flex-col lg:flex-row gap-y-4 w-full">
          <p
            className="text-sm sm:text-base text-text-dark"
            dangerouslySetInnerHTML={{ __html: config.params.copyright }}
          />
          <span className="sr-only">{plainText(config.params.copyright)}</span>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-1/2 size-280 blur-2xl -translate-x-1/2 translate-y-1/2 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 30%, transparent) 0%, transparent 80%)",
        }}
      />
    </footer>
  );
}
