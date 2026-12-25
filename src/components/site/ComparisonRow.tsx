import DynamicIcon from "@/components/helpers/DynamicIcon";
import { readMarkdownEntry } from "@/lib/content";
import type { ComparisonRowSection } from "@/types";

export default function ComparisonRow() {
  const { data } = readMarkdownEntry<ComparisonRowSection>(
    "sections/comparison-row.md",
  );
  if (!data.enable) return null;

  return (
    <section className="section relative isolate overflow-x-hidden">
      <div className="container">
        <div className="section-container">
          <div className="section-intro centralize">
            <h2
              className="title hasHighlight"
              dangerouslySetInnerHTML={{ __html: data.title }}
            />
          </div>
          <div className="section-content">
            <div className="flex flex-col gap-y-5 px-4">
              {data.items.map(({ title, price, description, icon }) => (
                <div
                  key={title}
                  className="relative max-lg:border max-lg:border-border max-lg:rounded-4xl max-lg:p-6 max-lg:corner-squircle"
                >
                  <div className="flex items-center flex-col lg:flex-row lg:justify-between w-full gap-y-4 lg:gap-x-6">
                    <div className="bg-body border border-border px-5 w-full py-3 rounded-full flex items-center justify-center relative z-10 gap-x-2.5 lg:max-w-76">
                      {icon && (
                        <DynamicIcon
                          icon={icon}
                          className="size-4 text-primary shrink-0"
                        />
                      )}
                      <span className="font-semibold text-white text-base text-center">
                        {title}
                      </span>
                    </div>

                    {description && (
                      <div className="bg-body/80 border border-border/60 rounded-full px-5 py-2 text-sm text-text text-center relative z-10 max-w-md">
                        {description}
                      </div>
                    )}

                    <div className="bg-body border border-primary/30 px-5 w-full py-3 rounded-full flex items-center justify-center relative z-10 gap-x-2 lg:max-w-60">
                      <span className="text-primary font-secondary font-bold text-sm tracking-wide">
                        {price}
                      </span>
                    </div>
                  </div>

                  <div className="absolute inset-0 items-center -z-10 hidden lg:flex">
                    <div className="border-t border-border border-dashed w-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 grid place-items-center size-full -z-10 pointer-events-none">
        <div className="size-225 bg-radial from-primary-light/30 to-transparent from-0% to-70% rounded-full" />
      </div>
    </section>
  );
}
