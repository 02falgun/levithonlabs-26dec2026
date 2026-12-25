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
      <PageHeader title={data.page_header.title} />

      {data.integrations.enable && (
        <section className="section pt-0">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {data.integrations.items.map((item) => (
                <div
                  key={item.title}
                  className="p-6 xl:p-8 rounded-2xl bg-light border border-border group hover:border-primary/40 transition-all duration-300 text-center"
                >
                  <div className="mb-4 size-14 mx-auto rounded-xl bg-white/5 border border-border/60 grid place-items-center">
                    <DynamicIcon
                      icon={item.icon}
                      className={`text-2xl ${item.class ?? ""}`}
                    />
                  </div>
                  {item.category && (
                    <span className="block text-[11px] uppercase tracking-wider text-primary font-medium mb-1.5">
                      {item.category}
                    </span>
                  )}
                  <h3 className="text-h6 font-semibold text-white">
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
