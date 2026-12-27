import type { Metadata } from "next";
import Link from "next/link";
import CallToAction from "@/components/site/CallToAction";
import PageHeader from "@/components/site/PageHeader";
import { readMarkdownEntry } from "@/lib/content";
import type { BlogIndexData } from "@/types";

export const metadata: Metadata = {
  title: "Insights & Research",
  description:
    "Research notes, engineering updates and studio insights from Levithon Labs.",
};

export default function BlogPage() {
  const { data } = readMarkdownEntry<BlogIndexData>("blog/-index.md");

  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title={data.page_header?.title ?? "Insights & <strong>Published Research</strong>"}
        subtitle={data.description}
      />

      <section className="section">
        <div className="container">
          <div className="max-w-3xl mx-auto ll-card p-10 lg:p-12 text-center border-t-4 border-t-[var(--ll-teal)]">
            <span className="inline-block px-3 py-1 rounded bg-[var(--ll-orange-soft)] text-[var(--ll-orange)] text-xs font-semibold mb-5">
              Published Research
            </span>
            <h2 className="text-3xl font-bold text-[var(--ll-ink)] mb-4">
              {data.empty_state?.title ?? "Articles Coming Soon"}
            </h2>
            <p className="text-[var(--ll-body)] mb-8 leading-relaxed">
              {data.empty_state?.description}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href={
                  data.empty_state?.button_link ??
                  "/portfolio/ear-biometric-identification"
                }
                className="btn btn-primary"
              >
                {data.empty_state?.button_label ?? "Read Research Summary"}
              </Link>
              <Link href="/portfolio" className="btn btn-outline">
                Explore Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
