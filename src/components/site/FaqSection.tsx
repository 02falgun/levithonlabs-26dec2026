import Link from "next/link";
import { readMarkdownEntry } from "@/lib/content";
import type { FaqSection as FaqSectionType } from "@/types";
import Accordion from "./Accordion";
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
          {/* Left Support Card */}
          <div className="lg:col-span-4 hp-card p-7 sm:p-8 lg:sticky lg:top-28">
            <div className="flex items-center gap-4 mb-6">
              <div className="size-14 rounded-full bg-[#1B1717] text-white font-secondary font-bold text-lg flex items-center justify-center shrink-0">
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
              Ask a question <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* Right Accordion Stack */}
          <div className="lg:col-span-8">
            {data.items.map((item, idx) => (
              <Accordion
                key={item.question}
                index={idx}
                defaultOpen={idx === 0}
                title={item.question}
                content={item.answer}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
