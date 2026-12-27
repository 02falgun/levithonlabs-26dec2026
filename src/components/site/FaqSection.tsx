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
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <span className="ll-eyebrow mb-3">Support & Clarity</span>
              <h2
                className="text-3xl lg:text-4xl font-bold hasHighlight mb-4"
                dangerouslySetInnerHTML={{ __html: data.title }}
              />
              <p className="text-[var(--ll-body)] mb-7 leading-relaxed">
                {data.description}
              </p>
              {data.button?.enable && data.button.link && (
                <Link href={data.button.link} className="btn btn-outline">
                  {data.button.label}
                </Link>
              )}
            </div>
          </div>
          <div className="lg:col-span-7">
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
    </section>
  );
}
