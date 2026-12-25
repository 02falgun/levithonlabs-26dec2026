import Link from "next/link";
import { readMarkdownEntry } from "@/lib/content";
import type { FaqSection as FaqSectionType } from "@/types";
import Accordion from "./Accordion";

export default function FaqSection() {
  const { data } = readMarkdownEntry<FaqSectionType>("sections/faq.md");
  if (!data.enable) return null;

  return (
    <section className="section">
      <div className="container">
        <div className="section-container grid lg:grid-cols-2">
          <div className="section-intro max-lg:text-center">
            <div className="sticky top-28">
              <h2
                className="title lg:ml-0"
                dangerouslySetInnerHTML={{ __html: data.title }}
              />
              <p className="subtitle lg:ml-0">{data.description}</p>
              {data.button?.enable && data.button.link && (
                <Link href={data.button.link} className="btn btn-outline mt-9">
                  {data.button.label}
                </Link>
              )}
            </div>
          </div>
          <div className="section-content">
            <div className="space-y-4">
              {data.items.map((item) => (
                <Accordion
                  key={item.question}
                  title={item.question}
                  content={item.answer}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
