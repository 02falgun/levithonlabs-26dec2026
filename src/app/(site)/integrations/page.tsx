import type { Metadata } from "next";
import DynamicIcon from "@/components/helpers/DynamicIcon";
import CallToAction from "@/components/site/CallToAction";
import FaqSection from "@/components/site/FaqSection";
import PageHeader from "@/components/site/PageHeader";
import { readMarkdownEntry } from "@/lib/content";
import type { IntegrationsData } from "@/types";

export const metadata: Metadata = {
  title: "Technologies & Tools",
  description:
    "Explore the core engineering, artificial intelligence, cloud, multimedia and marketing disciplines used by Levithon Labs.",
};

export default function IntegrationsPage() {
  const { data } = readMarkdownEntry<IntegrationsData>("integrations/-index.md");

  return (
    <>
      <PageHeader
        eyebrow="Technologies & Tools"
        title={data.page_header.title}
        subtitle={data.description}
      />

      {data.integrations.enable && (
        <section className="section">
          <div className="container">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {data.integrations.items.map((item, idx) => (
                <div
                  key={item.title}
                  className="ll-card ll-card-hover p-7 flex flex-col items-start"
                >
                  <div className="mb-4 size-12 rounded-lg bg-[var(--ll-mist)] border border-[var(--ll-border)] grid place-items-center">
                    <DynamicIcon
                      icon={item.icon}
                      className={`text-xl ${
                        idx % 2 === 0
                          ? "text-[var(--ll-orange)]"
                          : "text-[var(--ll-teal)]"
                      }`}
                    />
                  </div>
                  {item.category && (
                    <span className="text-[11px] uppercase tracking-wider text-[var(--ll-teal)] font-semibold mb-1.5">
                      {item.category}
                    </span>
                  )}
                  <h3 className="text-base font-bold text-[var(--ll-ink)]">
                    {item.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqSection />
      <CallToAction />
    </>
  );
}
