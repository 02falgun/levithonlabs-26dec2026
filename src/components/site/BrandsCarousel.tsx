import { readMarkdownEntry } from "@/lib/content";
import type { BrandsSection } from "@/types";

export default function BrandsCarousel() {
  const { data } = readMarkdownEntry<BrandsSection>("sections/brands.md");
  if (!data.enable) return null;

  return (
    <section className="section-sm pt-16 xl:pt-20">
      <div className="container">
        <div className="text-center mb-10">
          <p
            className="text-text-light text-base"
            dangerouslySetInnerHTML={{ __html: data.title }}
          />
        </div>
        <div className="flex gap-3 sm:gap-4 flex-wrap justify-center items-center">
          {(data.names ?? []).map((name) => (
            <div
              key={name}
              className="px-5 py-3 rounded-full bg-white/5 border border-border text-text-light font-secondary font-semibold text-sm sm:text-base tracking-tight hover:border-primary/40 hover:text-white transition-colors duration-200"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
