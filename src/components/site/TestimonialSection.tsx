import Link from "next/link";
import { readMarkdownEntry } from "@/lib/content";
import type { TestimonialSection as TestimonialSectionType } from "@/types";

export default function TestimonialSection() {
  const { data } = readMarkdownEntry<TestimonialSectionType>(
    "sections/testimonial.md",
  );
  if (!data.enable) return null;

  return (
    <section className="section ll-mist-band border-y border-[var(--ll-border)]">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <span className="ll-eyebrow mb-3">Standards & Research</span>
          <h2
            className="text-3xl lg:text-4xl font-bold hasHighlight mb-3"
            dangerouslySetInnerHTML={{ __html: data.title }}
          />
          {data.subtitle && (
            <p className="text-[var(--ll-body)]">{data.subtitle}</p>
          )}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.testimonials.map((item, idx) => (
            <div
              key={item.name}
              data-reveal
              className="ll-card ll-card-hover p-7 flex flex-col justify-between relative overflow-hidden"
            >
              <div
                className={`h-1 w-full absolute top-0 left-0 ${
                  idx === 1 ? "bg-[var(--ll-orange)]" : "bg-[var(--ll-teal)]"
                }`}
              />
              <div>
                {item.badge && (
                  <span className="inline-block px-3 py-1 rounded-md bg-[var(--ll-mist)] border border-[var(--ll-border)] text-[var(--ll-teal)] text-xs font-semibold mb-5">
                    {item.badge}
                  </span>
                )}
                <p className="text-[var(--ll-body)] text-[15px] leading-relaxed">
                  {item.content}
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-[var(--ll-border)] flex items-center justify-between gap-4">
                <div>
                  <p className="text-[var(--ll-ink)] font-bold text-sm">
                    {item.name}
                  </p>
                  <p className="text-[var(--ll-muted)] text-xs mt-0.5">
                    {item.designation}
                  </p>
                </div>
                {item.link && (
                  <Link
                    href={item.link}
                    className="text-xs font-semibold text-[var(--ll-orange)] hover:underline shrink-0"
                  >
                    {item.link_label ?? "Read →"}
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
