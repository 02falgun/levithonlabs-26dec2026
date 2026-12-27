import Link from "next/link";
import DynamicIcon from "@/components/helpers/DynamicIcon";
import BrandsCarousel from "@/components/site/BrandsCarousel";
import BusinessNeeds from "@/components/site/BusinessNeeds";
import CallToAction from "@/components/site/CallToAction";
import ComparisonRow from "@/components/site/ComparisonRow";
import FaqSection from "@/components/site/FaqSection";
import PageHeader from "@/components/site/PageHeader";
import { readMarkdownEntry } from "@/lib/content";
import type { ServicesData } from "@/types";

export default function ServicesView() {
  const { data } = readMarkdownEntry<ServicesData>("features/-index.md");

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={data.banner.title}
        subtitle={data.banner.content}
      />

      <BrandsCarousel />

      {data.smart_platform.enable && (
        <section className="section">
          <div className="container">
            <div className="max-w-2xl mb-12">
              <span className="ll-eyebrow mb-3">Our Pillars</span>
              <h2
                className="text-3xl lg:text-4xl font-bold hasHighlight"
                dangerouslySetInnerHTML={{ __html: data.smart_platform.title }}
              />
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.smart_platform.cards.map((card) => (
                <div
                  key={card.title}
                  className={`ll-card ll-card-hover p-7 flex flex-col justify-between ${
                    card.classNames ?? ""
                  }`}
                >
                  <div>
                    {card.logo && (
                      <div className="size-11 rounded-lg bg-[var(--ll-orange-soft)] flex items-center justify-center mb-5">
                        <DynamicIcon
                          icon={card.logo}
                          className="size-5 text-[var(--ll-orange)]"
                        />
                      </div>
                    )}
                    <h3 className="text-xl font-bold text-[var(--ll-ink)] mb-2.5">
                      {card.title}
                    </h3>
                    {card.subtitle && (
                      <p className="text-sm text-[var(--ll-body)] leading-relaxed">
                        {card.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {data.service_features.enable &&
        data.service_features.items.map((feature, idx) => (
          <section
            key={feature.title}
            className={`section ${idx % 2 === 0 ? "ll-mist-band border-y border-[var(--ll-border)]" : ""}`}
          >
            <div className="container">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div>
                  {feature.badge && (
                    <span className="ll-eyebrow mb-3">{feature.badge}</span>
                  )}
                  <h2
                    className="text-3xl lg:text-4xl font-bold hasHighlight"
                    dangerouslySetInnerHTML={{ __html: feature.title }}
                  />
                </div>
                {feature.href && (
                  <Link href={feature.href} className="btn btn-outline btn-sm shrink-0">
                    Explore Offerings →
                  </Link>
                )}
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {feature.items.map((item) => (
                  <article key={item.title} className="ll-card ll-card-hover p-6">
                    <div className="size-10 rounded-lg bg-[var(--ll-mist)] border border-[var(--ll-border)] grid place-items-center mb-4">
                      <DynamicIcon
                        icon={item.icon}
                        className="text-[var(--ll-teal)] text-base"
                      />
                    </div>
                    <h3 className="text-base font-bold text-[var(--ll-ink)] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[var(--ll-body)] text-sm leading-relaxed">
                      {item.content}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}

      <BusinessNeeds />
      <ComparisonRow />
      <FaqSection />
      <CallToAction />
    </>
  );
}
