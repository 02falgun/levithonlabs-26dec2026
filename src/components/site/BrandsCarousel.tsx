import { readMarkdownEntry } from "@/lib/content";
import type { BrandsSection } from "@/types";

export default function BrandsCarousel() {
  const { data } = readMarkdownEntry<BrandsSection>("sections/brands.md");
  if (!data.enable) return null;

  return (
    <section className="py-12 border-y border-[var(--ll-border)] ll-mist-band">
      <div className="container">
        <p
          className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ll-muted)] mb-7"
          dangerouslySetInnerHTML={{ __html: data.title }}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {(data.names ?? []).map((name) => (
            <div
              key={name}
              className="flex items-center justify-center text-center px-3 py-4 rounded-lg bg-[var(--ll-surface)] border border-[var(--ll-border)] text-[var(--ll-ink)] font-secondary font-bold text-xs sm:text-sm leading-tight"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
