import type { Metadata } from "next";
import Badge from "@/components/site/Badge";
import CallToAction from "@/components/site/CallToAction";
import FaqSection from "@/components/site/FaqSection";
import PricingSection from "@/components/site/PricingSection";
import { readMarkdownEntry } from "@/lib/content";
import type { PricingData } from "@/types";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Indicative starting prices in NPR and USD for websites, e-commerce, custom-coded platforms and SaaS applications from Levithon Labs.",
};

export default function PricingPage() {
  const { data } = readMarkdownEntry<PricingData>("pricing/-index.md");

  return (
    <>
      <section className="section-ph pb-0 relative overflow-hidden">
        <div className="container relative">
          <div className="absolute top-0 left-0 w-full pointer-events-none">
            <div className="h-100 w-full overflow-hidden -translate-y-10">
              <canvas className="heroSporeCanvas w-full" />
            </div>
          </div>
          <div className="row justify-center">
            <div className="mb-10 text-center relative z-10">
              <h1
                className="mb-6 lg:col-9 mx-auto text-h3 lg:text-h1 hasHighlight"
                dangerouslySetInnerHTML={{ __html: data.page_header.title }}
              />
              <p className="mb-10 lg:col-6 mx-auto text-text-light text-base">
                {data.page_header.content}
              </p>
            </div>
          </div>
        </div>
        <div
          className="absolute left-1/2 top-0 -translate-y-1/2 -translate-x-1/2 size-160 xl:size-300 -z-20 blur-2xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, var(--color-primary) 0%, color-mix(in srgb, var(--color-primary) 78%, transparent) 20%, transparent 70%)",
          }}
        />
        <PricingSection data={data} isHome={false} />
      </section>

      {data.comparison.enable && (
        <section className="section relative isolate overflow-hidden">
          <div className="container">
            <div className="section-container">
              <div className="section-intro centralize">
                <Badge title={data.comparison.badge} />
                <h2
                  className="title hasHighlight"
                  dangerouslySetInnerHTML={{ __html: data.comparison.title }}
                />
              </div>
              <div className="section-content">
                <div className="overflow-x-auto">
                  <div className="relative min-w-220 overflow-hidden rounded-3xl border border-border/80 bg-light/70 text-text shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-md">
                    <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] items-center text-sm md:text-base font-primary text-text relative z-10">
                      {data.comparison.headers.map((h, i) => (
                        <div
                          key={h.label}
                          className={`px-6 py-5 text-h6 font-semibold text-white ${
                            i === 0 ? "" : "text-center"
                          }`}
                        >
                          {h.label}
                        </div>
                      ))}
                    </div>

                    <div className="relative z-10">
                      {data.comparison.rows.map((row, i) => (
                        <div
                          key={row.feature}
                          className={`grid grid-cols-[1.4fr_1fr_1fr_1fr] items-center border-t border-border/60 ${
                            i % 2 === 0 ? "bg-white/5" : ""
                          }`}
                        >
                          <div className="px-6 py-4 text-white">
                            {row.feature}
                          </div>
                          {row.values.map((val, valIndex) => (
                            <div key={valIndex} className="px-6 py-4 text-center">
                              <span
                                className={`font-medium ${
                                  valIndex === 0 ? "text-white" : "text-text"
                                }`}
                              >
                                {String(val)}
                              </span>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <FaqSection />
      <CallToAction />
    </>
  );
}
