import Link from "next/link";
import config from "@/config/config.json";
import menu from "@/config/menu.json";

const QUICK_PILLS = [
  { label: "Services", url: "/services" },
  { label: "Portfolio", url: "/portfolio" },
  { label: "About Us", url: "/about" },
  { label: "Pricing", url: "/pricing" },
  { label: "Careers", url: "/careers" },
];

export default function Footer() {
  const telHref = `tel:${config.params.footer_phone.replace(/\s+/g, "")}`;

  return (
    <footer className="hp-dark-band border-t border-white/10 relative overflow-hidden">
      <div className="container pt-20 pb-10">
        {/* Centered Brand Logo */}
        <div className="flex justify-center mb-12">
          <Link href="/" className="inline-block">
            <img
              src="/images/logo.svg"
              width={210}
              height={46}
              className="h-11 w-auto"
              alt="Levithon Labs"
            />
          </Link>
        </div>

        {/* Hapto Signature Pill Navigation Row */}
        <div className="flex flex-wrap items-center justify-center gap-3 pb-14 border-b border-white/12">
          {QUICK_PILLS.map((pill) => (
            <Link
              key={pill.url}
              href={pill.url}
              className="btn-dark-pill inline-flex items-center gap-3"
            >
              <span className="size-6 rounded-full bg-white text-[#1B1717] inline-flex items-center justify-center text-xs font-bold">
                ↗
              </span>
              <span>{pill.label}</span>
            </Link>
          ))}
        </div>

        {/* 4-Column Link Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 py-14 border-b border-white/12">
          {/* Work Inquiry Left */}
          <div className="lg:col-span-5">
            <h3 className="text-xs uppercase tracking-[0.08em] text-[#919191] font-medium mb-6">
              Work Inquiry
            </h3>
            <div className="space-y-4">
              <a
                href={`mailto:${config.params.footer_email}`}
                className="flex items-center gap-4 group"
              >
                <span className="size-11 rounded-lg bg-[#F12602] text-white inline-flex items-center justify-center shrink-0 text-sm font-bold">
                  ✉
                </span>
                <div>
                  <span className="block text-xs text-[#919191]">Email</span>
                  <span className="text-lg font-bold text-white group-hover:text-[#F12602] transition-colors">
                    {config.params.footer_email}
                  </span>
                </div>
              </a>

              <a href={telHref} className="flex items-center gap-4 group">
                <span className="size-11 rounded-lg bg-[#F12602] text-white inline-flex items-center justify-center shrink-0 text-sm font-bold">
                  ☎
                </span>
                <div>
                  <span className="block text-xs text-[#919191]">Phone</span>
                  <span className="text-lg font-bold text-white group-hover:text-[#F12602] transition-colors">
                    {config.params.footer_phone}
                  </span>
                </div>
              </a>
            </div>
            <p className="text-xs text-[#919191] mt-6">
              {config.params.office_address} · {config.params.working_hours}
            </p>
          </div>

          {/* Learn More */}
          <div className="lg:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.08em] text-[#E2E2E2] font-medium mb-5">
              {menu.footer_col_1_title}
            </h3>
            <ul className="space-y-3">
              {menu.footer_primary.map((item) => (
                <li key={item.url}>
                  <Link
                    href={item.url}
                    className="text-sm text-[#919191] hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Work */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.08em] text-[#E2E2E2] font-medium mb-5">
              {menu.footer_col_2_title}
            </h3>
            <ul className="space-y-3">
              {menu.footer_resource.map((item) => (
                <li key={item.url}>
                  <Link
                    href={item.url}
                    className="text-sm text-[#919191] hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div className="lg:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.08em] text-[#E2E2E2] font-medium mb-5">
              {menu.footer_col_3_title}
            </h3>
            <ul className="space-y-3">
              {menu.footer_legal.map((item) => (
                <li key={item.url}>
                  <Link
                    href={item.url}
                    className="text-sm text-[#919191] hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#919191]">
          <p dangerouslySetInnerHTML={{ __html: config.params.copyright }} />
          <p>Janakpurdham, Nepal · Est. {config.params.established}</p>
        </div>
      </div>
    </footer>
  );
}
