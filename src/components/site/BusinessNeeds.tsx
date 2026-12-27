import DynamicIcon from "@/components/helpers/DynamicIcon";
import { readMarkdownEntry } from "@/lib/content";
import type { BusinessNeedsSection } from "@/types";

export default function BusinessNeeds() {
  const { data } = readMarkdownEntry<BusinessNeedsSection>(
    "sections/business-needs.md",
  );
  if (!data.enable) return null;

  return (
    <section className="section hp-dark-band">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <span className="ll-eyebrow mb-3 text-[var(--hp-band-muted)]">How We Deliver</span>
          <h2
            className="text-3xl lg:text-5xl font-bold text-[var(--hp-band-ink)] hasHighlight-muted"
            dangerouslySetInnerHTML={{ __html: data.title }}
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {data.items.map((item) => (
            <div
              key={item.number}
              data-reveal
              className="hp-card p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-secondary font-bold text-2xl text-[var(--hp-accent-text)]">
                    {item.number}
                  </span>
                  {item.icon && (
                    <div className="size-10 rounded-lg bg-[var(--hp-soft)] flex items-center justify-center">
                      <DynamicIcon
                        icon={item.icon}
                        className="size-4 text-[var(--hp-accent-text)]"
                      />
                    </div>
                  )}
                </div>
                <h3 className="text-base font-bold text-[var(--hp-ink)] tracking-wide mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--hp-body)] leading-relaxed">
                  {item.content}
                </p>
              </div>
              <div className="h-[2px] w-8 bg-[var(--hp-accent)] rounded-full mt-6" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
