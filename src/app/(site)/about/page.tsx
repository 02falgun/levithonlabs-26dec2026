import type { Metadata } from "next";
import BrandsCarousel from "@/components/site/BrandsCarousel";
import CallToAction from "@/components/site/CallToAction";
import FaqSection from "@/components/site/FaqSection";
import OurStory from "@/components/site/OurStory";
import PageHeader from "@/components/site/PageHeader";
import TeamCard from "@/components/site/TeamCard";
import TestimonialSection from "@/components/site/TestimonialSection";
import { readMarkdownEntry } from "@/lib/content";
import type { AboutData } from "@/types";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the multidisciplinary team behind Levithon Labs in Janakpurdham, Nepal — uniting software engineering, AI research, multimedia production and digital strategy.",
};

export default function AboutPage() {
  const { data } = readMarkdownEntry<AboutData>("about/-index.md");

  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title={data.page_header.title}
        subtitle={data.page_header.subtitle}
      />

      {data.stats.enable && (
        <section className="relative z-20 -mt-10 pb-6">
          <div className="container">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {data.stats.items.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`ll-card p-6 text-center border-t-4 ${
                    i % 2 === 0
                      ? "border-t-[var(--ll-orange)]"
                      : "border-t-[var(--ll-teal)]"
                  }`}
                >
                  <div className="text-3xl lg:text-4xl font-bold font-secondary text-[var(--ll-ink)] mb-1">
                    {stat.value}
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-[var(--ll-muted)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {data.mission_vision?.enable && (
        <section className="section">
          <div className="container">
            <div className="max-w-2xl mb-10">
              <span className="ll-eyebrow mb-3">{data.mission_vision.badge ?? "Direction"}</span>
              <h2
                className="text-3xl lg:text-4xl font-bold hasHighlight"
                dangerouslySetInnerHTML={{ __html: data.mission_vision.title }}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="ll-card p-8 lg:p-10 border-l-4 border-l-[var(--ll-orange)]">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ll-orange)]">
                  {data.mission_vision.mission_title}
                </span>
                <p className="text-xl text-[var(--ll-ink)] font-semibold mt-3 leading-relaxed">
                  {data.mission_vision.mission}
                </p>
              </div>
              <div className="ll-card p-8 lg:p-10 border-l-4 border-l-[var(--ll-teal)]">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ll-teal)]">
                  {data.mission_vision.vision_title}
                </span>
                <p className="text-xl text-[var(--ll-ink)] font-semibold mt-3 leading-relaxed">
                  {data.mission_vision.vision}
                </p>
              </div>
            </div>
            {data.mission_vision.note && (
              <p className="text-xs text-[var(--ll-muted)] mt-4">
                {data.mission_vision.note}
              </p>
            )}
          </div>
        </section>
      )}

      <BrandsCarousel />
      <OurStory />

      {data.our_team.enable && (
        <section className="section ll-mist-band border-y border-[var(--ll-border)]">
          <div className="container">
            <div className="max-w-2xl mb-12">
              <span className="ll-eyebrow mb-3">{data.our_team.badge ?? "Our Team"}</span>
              <h2
                className="text-3xl lg:text-4xl font-bold hasHighlight"
                dangerouslySetInnerHTML={{ __html: data.our_team.title }}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.our_team.members.map((member) => (
                <TeamCard
                  key={member.name}
                  image={member.image}
                  name={member.name}
                  role={member.role}
                  bio={member.bio}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {data.core_values.enable && (
        <section className="section">
          <div className="container">
            <div className="max-w-2xl mb-12">
              <span className="ll-eyebrow mb-3">Our Values</span>
              <h2
                className="text-3xl lg:text-4xl font-bold hasHighlight mb-3"
                dangerouslySetInnerHTML={{ __html: data.core_values.title }}
              />
              {data.core_values.subtitle && (
                <p className="text-[var(--ll-body)]">
                  {data.core_values.subtitle}
                </p>
              )}
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.core_values.items.map((item, idx) => (
                <div key={item.title} className="ll-card ll-card-hover p-7">
                  <span
                    className={`block w-8 h-[3px] rounded-full mb-4 ${
                      idx % 2 === 0
                        ? "bg-[var(--ll-orange)]"
                        : "bg-[var(--ll-teal)]"
                    }`}
                  />
                  <h3 className="text-lg font-bold text-[var(--ll-ink)] mb-2">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-sm text-[var(--ll-body)] leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <TestimonialSection />
      <FaqSection />
      <CallToAction />
    </>
  );
}
