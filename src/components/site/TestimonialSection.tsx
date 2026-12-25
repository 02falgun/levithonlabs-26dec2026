import Link from "next/link";
import { readMarkdownEntry } from "@/lib/content";
import type { TestimonialSection as TestimonialSectionType } from "@/types";
import GradientBlob from "./GradientBlob";

export default function TestimonialSection() {
  const { data } = readMarkdownEntry<TestimonialSectionType>(
    "sections/testimonial.md",
  );
  if (!data.enable) return null;

  return (
    <section className="section relative">
      <div className="container">
        <div className="section-container">
          <div className="section-intro centralize">
            <h2
              className="title hasHighlight"
              dangerouslySetInnerHTML={{ __html: data.title }}
            />
            {data.subtitle && <p className="subtitle">{data.subtitle}</p>}
          </div>
          <div className="section-content">
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7 items-stretch">
              {data.testimonials.map((item) => (
                <div key={item.name} className="h-full flex flex-col">
                  <div className="p-8 rounded-[30px] corner-squircle bg-light/70 border border-border/70 h-full flex flex-col justify-between hover:border-primary/40 transition-colors duration-300">
                    <div>
                      {item.badge && (
                        <span className="inline-block px-3.5 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-medium mb-6">
                          {item.badge}
                        </span>
                      )}
                      <p className="text-text-light text-lg leading-relaxed">
                        {item.content}
                      </p>
                    </div>
                    <div>
                      <hr className="opacity-15 my-8" />
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-white font-semibold">{item.name}</p>
                          <p className="text-text-dark text-sm">
                            {item.designation}
                          </p>
                        </div>
                        {item.link && (
                          <Link
                            href={item.link}
                            className="text-sm font-medium text-primary hover:text-white transition-colors shrink-0"
                          >
                            {item.link_label ?? "Learn more →"}
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <GradientBlob />
    </section>
  );
}
