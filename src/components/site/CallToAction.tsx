import Link from "next/link";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { readMarkdownEntry } from "@/lib/content";
import type { CtaSection } from "@/types";
import { SlashLoader } from "./SectionIndex";

export default function CallToAction() {
  const { data } = readMarkdownEntry<CtaSection>("sections/call-to-action.md");
  if (!data.enable) return null;

  return (
    <section className="section hp-light-band pt-6">
      <div className="container">
        <div
          data-reveal
          className="hp-dark-band rounded-2xl border border-[var(--hp-band-border)] p-10 sm:p-14 lg:p-16"
        >
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.08em] text-[var(--hp-band-muted)] mb-5">
                <SlashLoader count={3} />
                <span>Start a Project</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--hp-band-ink)] leading-[1.1] hasHighlight-muted mb-4"
                dangerouslySetInnerHTML={{ __html: data.title }}
              />
              <p className="text-[var(--hp-band-body)] text-base sm:text-lg max-w-2xl leading-relaxed text-balance">
                {data.description}
              </p>
            </div>
            {data.button?.enable && (
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:items-end xl:items-center lg:justify-end gap-3">
                {data.button.link && (
                  <Link
                    href={data.button.link}
                    className="btn btn-primary min-w-[200px]"
                  >
                    {data.button.label}
                    <FaArrowUpRightFromSquare className="size-3.5" aria-hidden="true" />
                  </Link>
                )}
                {data.button.secondary_label && data.button.secondary_link && (
                  <Link
                    href={data.button.secondary_link}
                    className="btn btn-outline-light min-w-[200px]"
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
