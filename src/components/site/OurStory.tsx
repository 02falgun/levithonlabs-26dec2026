import Link from "next/link";
import { readMarkdownEntry } from "@/lib/content";
import type { OurStorySection } from "@/types";

export default function OurStory() {
  const { data } = readMarkdownEntry<OurStorySection>("sections/our-story.md");
  if (!data.enable) return null;

  const initials = data.ceo.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <section className="section hp-light-band">
      <div className="container">
        <div className="hp-card overflow-hidden">
          <div className="grid lg:grid-cols-12">
            {/* Left Warm Executive Panel */}
            <div className="lg:col-span-4 hp-dark-band p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[var(--hp-band-border)]">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--hp-accent-text)] block mb-6">
                  {data.badge ?? "Our Story"}
                </span>
                <div
                  className="size-20 rounded-xl bg-[var(--hp-accent)] flex items-center justify-center mb-5"
                  aria-hidden="true"
                >
                  <span className="font-secondary font-bold text-2xl text-[var(--hp-accent-on)]">
                    {initials || "LL"}
                  </span>
                </div>
                <p className="text-[var(--hp-band-ink)] font-bold text-xl">{data.ceo.name}</p>
                <p className="text-[var(--hp-band-muted)] text-sm mt-1">{data.ceo.role}</p>
              </div>
              <div className="mt-10 pt-6 border-t border-[var(--hp-band-border)]">
                <p className="text-xs text-[var(--hp-band-muted)]">
                  Janakpurdham, Nepal · Established 2026
                </p>
              </div>
            </div>

            {/* Right Story Copy */}
            <div className="lg:col-span-8 p-8 lg:p-12">
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold hasHighlight-muted mb-6"
                dangerouslySetInnerHTML={{ __html: data.title }}
              />
              <div
                className="text-base leading-relaxed text-[var(--hp-body)] space-y-4 mb-8 [&>p>strong]:text-[var(--hp-ink)] [&>p>strong]:font-semibold"
                dangerouslySetInnerHTML={{ __html: data.letter }}
              />

              {data.letter_points.length > 0 && (
                <div className="grid sm:grid-cols-3 gap-3 mb-8">
                  {data.letter_points.map((point) => (
                    <div
                      key={point}
                      className="hp-soft-box p-4 text-sm font-medium text-[var(--hp-ink)] leading-snug"
                    >
                      <span className="block w-5 h-[2px] bg-[var(--hp-accent)] mb-2.5" />
                      {point}
                    </div>
                  ))}
                </div>
              )}

              {data.button?.enable && (
                <div className="flex flex-wrap gap-3">
                  <Link href={data.button.link} className="btn btn-primary">
                    {data.button.label} <span aria-hidden="true">↗</span>
                  </Link>
                  {data.button.secondary_label && data.button.secondary_link && (
                    <Link
                      href={data.button.secondary_link}
                      className="btn btn-outline"
                    >
                      {data.button.secondary_label}
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
