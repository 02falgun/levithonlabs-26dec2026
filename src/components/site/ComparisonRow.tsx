import DynamicIcon from "@/components/helpers/DynamicIcon";
import { readMarkdownEntry } from "@/lib/content";
import type { ComparisonRowSection } from "@/types";

export default function ComparisonRow() {
  const { data } = readMarkdownEntry<ComparisonRowSection>(
    "sections/comparison-row.md",
  );
  if (!data.enable) return null;

  return (
    <section className="section">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <span className="ll-eyebrow mb-3">Why Levithon Labs</span>
            <h2
              className="text-3xl lg:text-4xl font-bold hasHighlight mb-4"
              dangerouslySetInnerHTML={{ __html: data.title }}
            />
            <p className="text-[var(--ll-body)] leading-relaxed">
              Working with one coordinated team eliminates handoff friction
              between engineers, designers, researchers and strategists.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {data.items.map(({ title, price, description, icon }) => (
              <div
                key={title}
                data-reveal
                className="ll-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[var(--ll-teal)] transition-colors"
              >
                <div className="flex items-start gap-4">
                  {icon && (
                    <div className="size-11 rounded-lg bg-[var(--ll-orange-soft)] flex items-center justify-center shrink-0">
                      <DynamicIcon
                        icon={icon}
                        className="size-5 text-[var(--ll-orange)]"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-bold text-[var(--ll-ink)]">
                      {title}
                    </h3>
                    {description && (
                      <p className="text-sm text-[var(--ll-body)] mt-1">
                        {description}
                      </p>
                    )}
                  </div>
                </div>
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-md bg-[var(--ll-mist)] border border-[var(--ll-border)] text-xs font-semibold text-[var(--ll-teal)] whitespace-nowrap shrink-0 self-start sm:self-center">
                  {price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
