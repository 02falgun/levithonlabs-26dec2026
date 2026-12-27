import Link from "next/link";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { readMarkdownEntry } from "@/lib/content";
import type { FaqSection as FaqSectionType } from "@/types";
import FaqAccordionList from "./FaqAccordionList";
import SectionIndex from "./SectionIndex";

export default function FaqSection({ showIndex = false }: { showIndex?: boolean }) {
  const { data } = readMarkdownEntry<FaqSectionType>("sections/faq.md");
  if (!data.enable) return null;

  return (
    <section className="section hp-light-band">
      <div className="container">
        {showIndex && <SectionIndex label="FAQ" index="07" />}

        <div className="mb-12 max-w-2xl">
          <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] tracking-[-0.025em]">
            Your questions,{" "}
            <span className="hp-two-tone-muted">answered clearly</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left Sticky Support Card */}
          <div className="lg:col-span-4 hp-card p-7 sm:p-8 lg:sticky lg:top-28">
            <div className="flex items-center gap-4 mb-6">
              <div className="size-14 rounded-xl bg-[var(--hp-accent)] text-[var(--hp-accent-on)] font-secondary font-bold text-lg flex items-center justify-center shrink-0">
                LL
              </div>
              <div>
                <p className="font-bold text-[var(--hp-ink)] text-base">
                  Levithon Labs
                </p>
                <p className="text-xs text-[var(--hp-eyebrow)]">
                  Studio Team · Nepal
                </p>
              </div>
            </div>

            <div className="border-t border-[var(--hp-border)] pt-6 mb-6">
              <p className="font-secondary font-bold text-xl text-[var(--hp-ink)] mb-2">
                Didn&apos;t find your answer?
              </p>
              <p className="text-sm text-[var(--hp-body)] leading-relaxed">
                {data.description}
              </p>
            </div>

            <Link
              href={data.button?.link || "/contact"}
              className="btn btn-primary w-full"
            >
              Ask a question
              <FaArrowUpRightFromSquare className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Right Single-Open Smooth Accordion Stack */}
          <div className="lg:col-span-8">
            <FaqAccordionList items={data.items} />
          </div>
        </div>
      </div>
    </section>
  );
}
