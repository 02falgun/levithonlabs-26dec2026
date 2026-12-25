import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import { readMarkdownEntry } from "@/lib/content";
import type { LegalPageData } from "@/types";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "General terms governing use of the Levithon Labs website and indicative project pricing.",
};

export default function TermsPage() {
  const { data, html } = readMarkdownEntry<LegalPageData>(
    "pages/term-and-condition.md",
  );

  return (
    <>
      <PageHeader title={data.title} subtitle={data.description} />
      <section className="section-sm">
        <div className="container">
          <div className="row justify-center">
            <div className="lg:col-10">
              <div
                className="content"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
