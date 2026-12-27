import Link from "next/link";
import { readMarkdownEntry } from "@/lib/content";
import type { CtaSection } from "@/types";
import DotWavePattern from "./DotWavePattern";

export default function CallToAction() {
  const { data } = readMarkdownEntry<CtaSection>("sections/call-to-action.md");
  if (!data.enable) return null;

  return (
    <section className="section pt-8 pb-20">
      <div className="container">
        <div className="ll-navy-band border rounded-2xl p-10 sm:p-14 lg:p-16 relative overflow-hidden">
          <DotWavePattern className="absolute right-0 bottom-0 w-80 lg:w-[440px] opacity-85" />
          <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-[#F28430] via-[#FDBA74] to-transparent" />
          <div className="relative z-10 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] ll-band-accent block mb-4">
              Let&apos;s Collaborate
            </span>
            <h2
              className="text-3xl lg:text-4xl font-bold ll-band-heading hasHighlight mb-4"
              dangerouslySetInnerHTML={{ __html: data.title }}
            />
            <p className="ll-band-body text-base sm:text-lg mb-8 leading-relaxed">
              {data.description}
            </p>
            {data.button?.enable && (
              <div className="flex flex-wrap gap-3">
                {data.button.link && (
                  <Link href={data.button.link} className="btn btn-primary">
                    {data.button.label}
                  </Link>
                )}
                {data.button.secondary_label && data.button.secondary_link && (
                  <Link
                    href={data.button.secondary_link}
                    className="btn btn-outline-light"
                  >
                    {data.button.secondary_label}
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
