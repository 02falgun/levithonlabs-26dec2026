import type { Metadata } from "next";
import CallToAction from "@/components/site/CallToAction";
import FaqSection from "@/components/site/FaqSection";
import PageHeader from "@/components/site/PageHeader";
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
      <PageHeader
        eyebrow="Pricing"
        title={data.page_header.title}
        subtitle={data.page_header.content}
      />

      <PricingSection data={data} isHome={false} />

      {data.comparison.enable && (
        <section className="section ll-mist-band border-y border-[var(--ll-border)]">
          <div className="container">
            <div className="max-w-2xl mb-10">
              <span className="ll-eyebrow mb-3">{data.comparison.badge ?? "Summary"}</span>
              <h2
                className="text-3xl lg:text-4xl font-bold hasHighlight"
                dangerouslySetInnerHTML={{ __html: data.comparison.title }}
              />
            </div>
            <div className="ll-card overflow-x-auto">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead className="ll-table-head border-b border-[var(--ll-border)]">
                  <tr>
                    {data.comparison.headers.map((h, i) => (
                      <th
                        key={h.label}
                        className={`px-6 py-4 text-sm font-semibold ${
                          i === 0 ? "text-left" : "text-center"
                        }`}
                      >
                        {h.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.comparison.rows.map((row, i) => (
                    <tr
                      key={row.feature}
                      className={`border-t border-[var(--ll-border)] ${
                        i % 2 === 1 ? "bg-[var(--ll-mist)]/60" : ""
                      }`}
                    >
                      <td className="px-6 py-4 font-semibold text-[var(--ll-ink)] text-sm">
                        {row.feature}
                      </td>
                      {row.values.map((val, valIndex) => (
                        <td
                          key={valIndex}
                          className="px-6 py-4 text-center text-sm text-[var(--ll-body)] font-medium"
                        >
                          {String(val)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <FaqSection />
      <CallToAction />
    </>
  );
}
