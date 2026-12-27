import Link from "next/link";
import config from "@/config/config.json";
import menu from "@/config/menu.json";

export default function Footer() {
  const telHref = `tel:${config.params.footer_phone.replace(/\s+/g, "")}`;

  return (
    <footer className="ll-footer relative overflow-hidden">
      {/* Top light-orange accent bar */}
      <div className="h-1 w-full bg-linear-to-r from-[#FDBA74] via-[#F28430] to-[#FDBA74]" />

      <div className="container py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5 pr-4">
            <Link href="/" className="inline-block mb-5">
              <img
                src="/images/logo-light.svg"
                width={188}
                height={42}
                className="logo-for-light h-10 w-auto"
                alt="Levithon Labs"
              />
              <img
                src="/images/logo.svg"
                width={188}
                height={42}
                className="logo-for-dark h-10 w-auto"
                alt="Levithon Labs"
              />
            </Link>
            <p className="ll-footer-muted text-sm leading-relaxed max-w-md mb-6">
              {config.params.footer_tagline}
            </p>
            <div className="space-y-2 text-sm">
              <p className="ll-footer-text font-medium">
                {config.params.office_address}
              </p>
              <p className="ll-footer-muted">{config.params.working_hours}</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
                <a
                  href={`mailto:${config.params.footer_email}`}
                  className="text-[var(--ll-orange)] hover:underline font-semibold transition-colors"
                >
                  {config.params.footer_email}
                </a>
                <a
                  href={telHref}
                  className="ll-footer-link font-medium"
                >
                  {config.params.footer_phone}
                </a>
              </div>
            </div>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="ll-footer-heading text-sm font-semibold uppercase tracking-wider mb-5">
              {menu.footer_col_1_title}
            </h3>
            <ul className="space-y-3">
              {menu.footer_primary.map((item) => (
                <li key={item.url}>
                  <Link href={item.url} className="ll-footer-link text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-3">
            <h3 className="ll-footer-heading text-sm font-semibold uppercase tracking-wider mb-5">
              {menu.footer_col_2_title}
            </h3>
            <ul className="space-y-3">
              {menu.footer_resource.map((item) => (
                <li key={item.url}>
                  <Link href={item.url} className="ll-footer-link text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h3 className="ll-footer-heading text-sm font-semibold uppercase tracking-wider mb-5">
              {menu.footer_col_3_title}
            </h3>
            <ul className="space-y-3">
              {menu.footer_legal.map((item) => (
                <li key={item.url}>
                  <Link href={item.url} className="ll-footer-link text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t ll-footer-divider">
        <div className="container py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ll-footer-muted">
          <p dangerouslySetInnerHTML={{ __html: config.params.copyright }} />
          <p>Janakpurdham, Nepal · Est. {config.params.established}</p>
        </div>
      </div>
    </footer>
  );
}
