import type { Metadata } from "next";
import CallToAction from "@/components/site/CallToAction";
import FaqSection from "@/components/site/FaqSection";
import PageHeader from "@/components/site/PageHeader";
import { readMarkdownEntry } from "@/lib/content";
import type { CareersData } from "@/types";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Interested in working with Levithon Labs across software engineering, AI research, design or digital strategy? Send us your resume.",
};

export default function CareersPage() {
  const { data } = readMarkdownEntry<CareersData>("careers/-index.md");
  const email = data.empty_state?.email ?? "info@levithonlabs.com";

  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title={data.page_header.title}
        subtitle={data.description}
      />

      {data.what_we_offer?.enable && (
        <section className="section">
          <div className="container">
            <div className="max-w-2xl mb-10">
              <span className="ll-eyebrow mb-3">Life at Levithon Labs</span>
              <h2 className="text-3xl lg:text-4xl font-bold mb-3">
                {data.what_we_offer.title}
              </h2>
              <p className="text-[var(--ll-body)]">
                {data.what_we_offer.subtitle}
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {data.what_we_offer.offers?.map((offer, idx) => (
                <div
                  key={offer.title}
                  className={`ll-card p-6 border-t-4 ${
                    idx % 2 === 0
                      ? "border-t-[var(--ll-orange)]"
                      : "border-t-[var(--ll-teal)]"
                  }`}
                >
                  <h3 className="text-lg font-bold text-[var(--ll-ink)] mb-4">
                    {offer.title}
                  </h3>
                  <ul className="space-y-2 text-sm text-[var(--ll-body)]">
                    {offer.list?.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[var(--ll-teal)]">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section ll-mist-band border-y border-[var(--ll-border)]">
        <div className="container">
          <div className="max-w-2xl mx-auto ll-card p-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ll-ink)] mb-4">
              {data.empty_state?.title ?? "No Open Positions Right Now"}
            </h2>
            <p className="text-[var(--ll-body)] mb-8 leading-relaxed">
              {data.empty_state?.description}
            </p>
            <a
              href={`mailto:${email}?subject=${encodeURIComponent(
                "Career Inquiry — Levithon Labs",
              )}`}
              className="btn btn-primary"
            >
              {data.empty_state?.button_label ?? "Send Your Resume"}
            </a>
            <p className="text-xs text-[var(--ll-muted)] mt-4">{email}</p>
          </div>
        </div>
      </section>

      <FaqSection />
      <CallToAction />
    </>
  );
}
