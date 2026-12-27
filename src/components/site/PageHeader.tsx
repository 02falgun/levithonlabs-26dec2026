import Link from "next/link";
import SectionIndex from "./SectionIndex";

export default function PageHeader({
  title,
  subtitle,
  eyebrow,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}) {
  return (
    <section className="hp-dark-band pt-32 pb-16 lg:pt-36 lg:pb-24 border-b border-white/10">
      <div className="container">
        <SectionIndex label={eyebrow ?? "Levithon Labs"} index="01" dark />
        <div className="max-w-4xl">
          <div className="flex items-center gap-2 text-xs text-[#919191] mb-5">
            <Link href="/" className="hover:text-[#F12602] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#E2E2E2] font-medium">
              {eyebrow ?? "Page"}
            </span>
          </div>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#E2E2E2] leading-[1.08] tracking-[-0.03em] mb-5 hasHighlight-muted"
            dangerouslySetInnerHTML={{ __html: title }}
          />
          {subtitle && (
            <p className="text-base sm:text-xl text-[#919191] leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
