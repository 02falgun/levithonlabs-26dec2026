import Link from "next/link";
import DotWavePattern from "./DotWavePattern";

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
    <section className="ll-navy-band relative overflow-hidden border-b pt-32 pb-16 lg:pt-36 lg:pb-20">
      <DotWavePattern className="absolute right-0 bottom-0 w-96 lg:w-[460px] opacity-85" />
      <div className="container relative z-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs ll-band-muted mb-5">
            <Link href="/" className="hover:text-[var(--ll-orange)] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="ll-band-accent font-semibold">
              {eyebrow ?? "Levithon Labs"}
            </span>
          </div>
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold ll-band-heading leading-[1.12] mb-5 hasHighlight"
            dangerouslySetInnerHTML={{ __html: title }}
          />
          {subtitle && (
            <p className="text-base sm:text-lg ll-band-body leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-linear-to-r from-[#F28430] via-[#FDBA74] to-transparent" />
    </section>
  );
}
