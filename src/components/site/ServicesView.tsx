import Link from "next/link";
import DynamicIcon from "@/components/helpers/DynamicIcon";
import BrandsCarousel from "@/components/site/BrandsCarousel";
import BusinessNeeds from "@/components/site/BusinessNeeds";
import CallToAction from "@/components/site/CallToAction";
import ComparisonRow from "@/components/site/ComparisonRow";
import FaqSection from "@/components/site/FaqSection";
import GradientBlob from "@/components/site/GradientBlob";
import { readMarkdownEntry } from "@/lib/content";
import type { ServicesData } from "@/types";

export default function ServicesView() {
  const { data } = readMarkdownEntry<ServicesData>("features/-index.md");

  return (
    <>
      <section className="section-ph relative overflow-hidden pb-20">
        <div className="container relative">
          <div className="absolute top-0 left-0 w-full pointer-events-none">
            <div className="h-100 w-full overflow-hidden -translate-y-10">
              <canvas className="heroSporeCanvas w-full" />
            </div>
          </div>
          <div className="row justify-center">
            <div className="mb-10 text-center relative">
              <h1
                className="mb-8 lg:col-9 mx-auto text-h3 lg:text-h1 hasHighlight"
                dangerouslySetInnerHTML={{ __html: data.banner.title }}
              />
              <p className="mb-10 lg:col-6 mx-auto text-lg text-text">
                {data.banner.content}
              </p>
              <div className="flex gap-4 justify-center items-center flex-wrap">
                <Link className="btn btn-primary" href={data.banner.button_primary.link}>
                  {data.banner.button_primary.label}
                </Link>
                <Link className="btn btn-outline" href={data.banner.button_secondary.link}>
                  {data.banner.button_secondary.label}
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute left-1/2 top-0 -translate-y-1/2 -translate-x-1/2 size-160 xl:size-300 -z-20 blur-2xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, var(--color-primary) 0%, color-mix(in srgb, var(--color-primary) 78%, transparent) 20%, transparent 70%)",
          }}
        />
      </section>
      <hr className="h-px bg-linear-to-r from-transparent from-10% via-white/50 to-90% to-transparent border-0" />

      <BrandsCarousel />

      {data.smart_platform.enable && (
        <section className="section mx-5 relative isolate overflow-hidden">
          <div className="container">
            <div className="section-container">
              <div className="section-intro centralize">
                <h2
                  className="title hasHighlight"
                  dangerouslySetInnerHTML={{ __html: data.smart_platform.title }}
                />
              </div>
              <div className="section-content">
                <div className="grid md:grid-cols-2 xl:grid-cols-3 grid-flow-dense gap-7">
                  {data.smart_platform.cards.map((card) => (
                    <div
                      key={card.title}
                      className={`flex flex-col justify-between relative bg-primary/5 border border-border/50 rounded-2xl overflow-hidden hover:border-primary/40 transition-colors duration-300 ${
                        card.classNames ?? ""
                      }`}
                    >
                      <div className="p-8 text-center">
                        {card.logo && (
                          <div className="size-12 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto mb-5">
                            <DynamicIcon
                              icon={card.logo}
                              className="size-5 text-primary"
                            />
                          </div>
                        )}
                        <h3 className="text-h5-sm text-white font-semibold mb-3">
                          {card.title}
                        </h3>
                        {card.subtitle && (
                          <p className="text-text text-sm leading-relaxed">
                            {card.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <GradientBlob />
        </section>
      )}

      {data.service_features.enable &&
        data.service_features.items.map((feature) => (
          <section key={feature.title} className="section-sm relative isolate">
            <div className="container">
              <div className="rounded-3xl bg-light border border-border overflow-hidden">
                <div className="p-8 lg:p-12 xl:p-14">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
                    <div>
                      {feature.badge && (
                        <span className="inline-block text-xs font-medium uppercase tracking-wider text-primary mb-3">
                          {feature.badge}
                        </span>
                      )}
                      <h2
                        className="text-h3-sm lg:text-h2 font-bold hasHighlight"
                        dangerouslySetInnerHTML={{ __html: feature.title }}
                      />
                    </div>
                    {feature.href && (
                      <Link href={feature.href} className="btn btn-outline btn-sm shrink-0">
                        Explore Offerings →
                      </Link>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {feature.items.map((item) => (
                      <article
                        key={item.title}
                        className="bg-body/60 border border-border/70 rounded-2xl p-6"
                      >
                        <div className="size-10 rounded-xl bg-primary/15 border border-primary/30 grid place-items-center mb-4">
                          <DynamicIcon
                            icon={item.icon}
                            className="text-primary text-lg"
                          />
                        </div>
                        <h3 className="text-h6 font-bold text-white mb-2">
                          {item.title}
                        </h3>
                        <p className="text-text-dark text-sm leading-relaxed">
                          {item.content}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <GradientBlob />
          </section>
        ))}

      <BusinessNeeds />
      <ComparisonRow />
      <FaqSection />
      <CallToAction />
    </>
  );
}
