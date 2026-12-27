import DynamicIcon from "@/components/helpers/DynamicIcon";
import { readMarkdownEntry } from "@/lib/content";
import type { BusinessNeedsSection } from "@/types";

export default function BusinessNeeds() {
  const { data } = readMarkdownEntry<BusinessNeedsSection>(
    "sections/business-needs.md",
  );
  if (!data.enable) return null;

  return (
    <section className="section ll-mist-band border-y border-[var(--ll-border)]">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <span className="ll-eyebrow mb-3">How We Deliver</span>
          <h2
            className="text-3xl lg:text-4xl font-bold hasHighlight"
            dangerouslySetInnerHTML={{ __html: data.title }}
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {data.items.map((item) => (
            <div
              key={item.number}
              data-reveal
              className="ll-card ll-card-hover p-6 flex flex-col justify-between relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-secondary font-bold text-2xl text-[var(--ll-orange)]">
                    {item.number}
                  </span>
                  {item.icon && (
                    <div className="size-10 rounded-lg bg-[var(--ll-mist)] border border-[var(--ll-border)] flex items-center justify-center">
                      <DynamicIcon
                        icon={item.icon}
                        className="size-4 text-[var(--ll-teal)]"
                      />
                    </div>
                  )}
                </div>
                <h3 className="text-base font-bold text-[var(--ll-ink)] tracking-wide mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--ll-body)] leading-relaxed">
                  {item.content}
                </p>
              </div>
              <div className="h-[3px] w-10 bg-[var(--ll-teal)] rounded-full mt-6" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
