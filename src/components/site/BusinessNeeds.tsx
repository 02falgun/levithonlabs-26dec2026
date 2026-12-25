import DynamicIcon from "@/components/helpers/DynamicIcon";
import { readMarkdownEntry } from "@/lib/content";
import type { BusinessNeedsSection } from "@/types";

export default function BusinessNeeds() {
  const { data } = readMarkdownEntry<BusinessNeedsSection>(
    "sections/business-needs.md",
  );
  if (!data.enable) return null;

  return (
    <section className="section relative isolate">
      <div className="container">
        <div className="section-container">
          <div className="section-intro centralize">
            <h2
              className="title hasHighlight"
              dangerouslySetInnerHTML={{ __html: data.title }}
            />
          </div>
          <div className="section-content">
            <div className="flex flex-col gap-y-2 px-4">
              {data.items.map((item) => (
                <div
                  key={item.number}
                  className="p-8 xl:px-40 xl:py-6 relative"
                  data-bn-card={item.number}
                >
                  <div className="flex items-center flex-col lg:flex-row lg:justify-between gap-6">
                    {item.icon && (
                      <div className="size-20 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center max-lg:order-1 shrink-0">
                        <DynamicIcon
                          icon={item.icon}
                          className="size-8 text-primary"
                        />
                      </div>
                    )}
                    <div className="relative grid place-items-center max-lg:order-0 min-w-52">
                      <div className="text-[5rem] lg:text-[100px] font-extrabold t-stroke text-transparent leading-none">
                        {item.number}
                      </div>
                      <h3 className="text-h5-sm font-bold absolute text-white whitespace-nowrap">
                        {item.title}
                      </h3>
                    </div>
                    <p className="lg:col-5 text-sm sm:text-base max-lg:my-4 max-lg:order-3 max-lg:text-center text-text">
                      {item.content}
                    </p>
                  </div>
                  <div className="absolute inset-0 size-full -z-10 pointer-events-none">
                    <div
                      className="border border-border size-full rounded-t-4xl rounded-b-4xl bg-primary/5 corner-squircle"
                      style={{ transform: "perspective(100px) rotateX(-2deg)" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 grid place-items-center size-full -z-10 pointer-events-none">
        <div className="size-225 bg-radial from-primary/30 to-transparent from-0% to-70% rounded-full" />
      </div>
    </section>
  );
}
