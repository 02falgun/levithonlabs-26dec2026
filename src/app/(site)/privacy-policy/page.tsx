import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import { readMarkdownEntry } from "@/lib/content";
import type { LegalPageData } from "@/types";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Levithonlabs Innovation Private Limited handles inquiries and website information.",
};

export default function PrivacyPolicyPage() {
  const { data, html } = readMarkdownEntry<LegalPageData>(
    "pages/privacy-policy.md",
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
