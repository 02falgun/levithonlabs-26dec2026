import type { Metadata } from "next";
import CallToAction from "@/components/site/CallToAction";
import FaqSection from "@/components/site/FaqSection";
import GradientBlob from "@/components/site/GradientBlob";
import PageHeader from "@/components/site/PageHeader";
import ValueCard from "@/components/site/ValueCard";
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
      <PageHeader title={data.page_header.title} subtitle={data.description} />

      {data.what_we_offer?.enable && (
        <section className="section relative">
          <div className="container">
            <div className="section-container">
              <div className="section-intro centralize">
                <h2 className="title hasHighlight">{data.what_we_offer.title}</h2>
                <p className="subtitle">{data.what_we_offer.subtitle}</p>
              </div>
              <div className="section-content">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {data.what_we_offer.offers?.map((offer) => (
                    <ValueCard
                      key={offer.title}
                      logo={offer.logo}
                      title={offer.title}
                      list={offer.list}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <GradientBlob />
        </section>
      )}

      <section
        id="open-roles"
        className="section-box max-lg:overflow-hidden pb-16 xl:pb-19 bg-transparent relative isolate overflow-hidden"
      >
        <div className="container">
          <div className="section-container">
            <div className="section-intro centralize">
              <h2 className="title hasHighlight">
                Open <strong>Positions</strong>
              </h2>
            </div>
            <div className="section-content">
              <div className="max-w-2xl mx-auto rounded-3xl bg-light border border-border p-10 text-center">
                <h3 className="text-h4 font-bold text-white mb-4">
                  {data.empty_state?.title ?? "No Open Positions Right Now"}
                </h3>
                <p className="text-text mb-8 leading-relaxed">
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
                <p className="text-xs text-text-dark mt-4">{email}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 grid place-items-center size-full -z-10 pointer-events-none">
          <div className="size-225 bg-radial from-primary-light/30 to-transparent from-0% to-70% rounded-full" />
        </div>
      </section>

      <FaqSection />
      <CallToAction />
    </>
  );
}
