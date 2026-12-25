import type { Metadata } from "next";
import Badge from "@/components/site/Badge";
import BrandsCarousel from "@/components/site/BrandsCarousel";
import CallToAction from "@/components/site/CallToAction";
import FaqSection from "@/components/site/FaqSection";
import FeaturesGrid from "@/components/site/FeaturesGrid";
import GradientBlob from "@/components/site/GradientBlob";
import OurStory from "@/components/site/OurStory";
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
      <section className="section-ph pb-20 overflow-hidden">
        <div className="container">
          <div className="lg:max-w-4xl mx-auto text-center">
            <h1
              className="hasHighlight mb-6"
              dangerouslySetInnerHTML={{ __html: data.page_header.title }}
            />
            <p className="mb-5 text-lg text-text">
              {data.page_header.subtitle}
            </p>
            {data.page_header.image && (
              <img
                src={data.page_header.image}
                alt="Levithon Labs team"
                decoding="async"
                fetchPriority="high"
                className="w-full h-auto object-cover aspect-video lg:aspect-1000/520 rounded-3xl mt-14"
              />
            )}
          </div>
          <div className="absolute inset-0 h-full w-full max-h-113 overflow-hidden -z-10 pointer-events-none">
            <canvas className="heroSporeCanvas w-full opacity-70" />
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

      {data.stats.enable && (
        <section className="section relative">
          <div className="container">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {data.stats.items.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-8 lg:p-10 lg:py-16 rounded-2xl bg-primary/10 border border-border/60"
                >
                  <div className="text-h2 lg:text-h1 leading-none font-bold font-secondary text-white mb-4">
                    {stat.value}
                  </div>
                  <p className="text-text text-base lg:text-lg">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="-translate-y-140">
            <GradientBlob />
          </div>
        </section>
      )}

      {data.mission_vision?.enable && (
        <section className="section">
          <div className="container">
            <div className="section-container">
              <div className="section-intro centralize">
                <Badge title={data.mission_vision.badge} />
                <h2
                  className="title hasHighlight"
                  dangerouslySetInnerHTML={{ __html: data.mission_vision.title }}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="rounded-3xl bg-light border border-border p-8 lg:p-10">
                  <span className="text-xs font-medium uppercase tracking-wider text-primary">
                    {data.mission_vision.mission_title}
                  </span>
                  <p className="text-h5-sm text-white font-medium mt-4 leading-relaxed">
                    {data.mission_vision.mission}
                  </p>
                </div>
                <div className="rounded-3xl bg-light border border-border p-8 lg:p-10">
                  <span className="text-xs font-medium uppercase tracking-wider text-primary">
                    {data.mission_vision.vision_title}
                  </span>
                  <p className="text-h5-sm text-white font-medium mt-4 leading-relaxed">
                    {data.mission_vision.vision}
                  </p>
                </div>
              </div>
              {data.mission_vision.note && (
                <p className="text-center text-xs text-text-dark">
                  {data.mission_vision.note}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      <OurStory />

      {data.our_team.enable && (
        <section className="section relative isolate overflow-hidden">
          <div className="container">
            <div className="section-container">
              <div className="section-intro centralize">
                <Badge title={data.our_team.badge} />
                <h2
                  className="title hasHighlight"
                  dangerouslySetInnerHTML={{ __html: data.our_team.title }}
                />
              </div>
              <div className="section-content">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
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
            </div>
          </div>
        </section>
      )}

      {data.core_values.enable && <FeaturesGrid ourFeatures={data.core_values} />}
      <TestimonialSection />
      <FaqSection />
      <CallToAction />
    </>
  );
}
