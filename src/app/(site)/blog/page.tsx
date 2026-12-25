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
        title={data.page_header?.title ?? "Insights & <strong>Published Research</strong>"}
        subtitle={data.description}
      />

      <section className="section pt-6">
        <div className="container relative isolate">
          <div className="max-w-3xl mx-auto rounded-3xl bg-light border border-border p-10 lg:p-12 text-center">
            <span className="inline-block px-3.5 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-medium mb-6">
              Published Research
            </span>
            <h2 className="text-h3 font-bold text-white mb-4">
              {data.empty_state?.title ?? "Articles Coming Soon"}
            </h2>
            <p className="text-text mb-8 leading-relaxed">
              {data.empty_state?.description}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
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
