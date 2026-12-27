import Link from "next/link";
import { readMarkdownEntry } from "@/lib/content";
import type { TestimonialSection as TestimonialSectionType } from "@/types";

export default function TestimonialSection() {
  const { data } = readMarkdownEntry<TestimonialSectionType>(
    "sections/testimonial.md",
  );
  if (!data.enable) return null;

  return (
    <section className="section hp-light-band">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <span className="ll-eyebrow mb-3">Standards &amp; Research</span>
          <h2
            className="text-3xl lg:text-5xl font-bold hasHighlight-muted mb-3"
            dangerouslySetInnerHTML={{ __html: data.title }}
          />
          {data.subtitle && (
            <p className="text-[var(--hp-body)]">{data.subtitle}</p>
          )}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.testimonials.map((item) => (
            <div
              key={item.name}
              data-reveal
              className="hp-card p-8 flex flex-col justify-between"
            >
              <div>
                <span className="font-secondary font-bold text-4xl text-[var(--hp-accent-text)] leading-none block mb-4">
                  “
                </span>
                <p className="text-[var(--hp-ink)] text-[15px] leading-relaxed font-medium">
                  {item.content}
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-[var(--hp-border)] flex items-center justify-between gap-4">
                <div>
                  <p className="text-[var(--hp-ink)] font-bold text-sm">
                    {item.name}
                  </p>
                  <p className="text-[var(--hp-eyebrow)] text-xs mt-0.5">
                    {item.designation}
                  </p>
                </div>
                {item.link && (
                  <Link
                    href={item.link}
                    className="text-xs font-semibold text-[var(--hp-accent-text)] hover:underline shrink-0"
                  >
                    {item.link_label ?? "Read ↗"}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
