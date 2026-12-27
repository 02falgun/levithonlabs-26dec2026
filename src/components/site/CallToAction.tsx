import Link from "next/link";
import { readMarkdownEntry } from "@/lib/content";
import type { CtaSection } from "@/types";

export default function CallToAction() {
  const { data } = readMarkdownEntry<CtaSection>("sections/call-to-action.md");
  if (!data.enable) return null;

  return (
    <section className="section hp-light-band pt-6">
      <div className="container">
        <div className="hp-dark-band rounded-2xl border border-white/10 p-10 sm:p-14 lg:p-16">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.08em] text-[#919191] mb-5">
                <span className="text-[#F12602] font-bold">///</span>
                <span>Start a Project</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#E2E2E2] leading-[1.1] hasHighlight-muted mb-4"
                dangerouslySetInnerHTML={{ __html: data.title }}
              />
              <p className="text-[#919191] text-base sm:text-lg max-w-xl leading-relaxed">
                {data.description}
              </p>
            </div>
            {data.button?.enable && (
              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                {data.button.link && (
                  <Link href={data.button.link} className="btn btn-primary">
                    {data.button.label} <span aria-hidden="true">↗</span>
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
