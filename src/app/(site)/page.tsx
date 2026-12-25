import type { Metadata } from "next";
import Link from "next/link";
import DynamicIcon from "@/components/helpers/DynamicIcon";
import ProjectCardView from "@/components/portfolio/ProjectCardView";
import BrandsCarousel from "@/components/site/BrandsCarousel";
import BusinessNeeds from "@/components/site/BusinessNeeds";
import CallToAction from "@/components/site/CallToAction";
import ComparisonRow from "@/components/site/ComparisonRow";
import FaqSection from "@/components/site/FaqSection";
import FeaturesGrid from "@/components/site/FeaturesGrid";
import GradientBlob from "@/components/site/GradientBlob";
import LeadGeneration from "@/components/site/LeadGeneration";
import OurStory from "@/components/site/OurStory";
import PricingSection from "@/components/site/PricingSection";
import ProcessCard from "@/components/site/ProcessCard";
import TestimonialSection from "@/components/site/TestimonialSection";
import ValueCard from "@/components/site/ValueCard";
import VideoShowcase from "@/components/site/VideoShowcase";
import { readMarkdownEntry } from "@/lib/content";
import { getFeaturedProjects } from "@/lib/projects";
import type { HomepageData, PricingData } from "@/types";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Levithon Labs | Software Development, AI & Creative Agency in Nepal",
  description:
    "Levithon Labs is a Nepal-based technology and creative agency offering software development, artificial intelligence, multimedia production and digital marketing services.",
};

function ChallengeIcon() {
  return (
    <svg className="shrink-0" width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path
        d="M9.99999 1.04163C14.9476 1.04163 18.9583 5.05241 18.9583 9.99996C18.9583 14.9475 14.9476 18.9583 9.99999 18.9583C5.05244 18.9583 1.04166 14.9475 1.04166 9.99996C1.04166 5.05241 5.05244 1.04163 9.99999 1.04163ZM8.02571 6.8538C7.69841 6.58685 7.2159 6.6057 6.9108 6.91077C6.60581 7.21587 6.5869 7.6984 6.85383 8.02568L6.9108 8.08915L8.82157 9.99996L6.91161 11.9108C6.5863 12.2362 6.58619 12.7638 6.91161 13.0891C7.23705 13.4143 7.76464 13.4145 8.09 13.0891L9.99999 11.1784L11.91 13.0891L11.9735 13.1461C12.3007 13.413 12.7832 13.394 13.0884 13.0891C13.3934 12.7842 13.4128 12.3015 13.1462 11.9742L13.0884 11.9108L11.1776 9.99996L13.0892 8.08915L13.1462 8.02568C13.4131 7.69839 13.3942 7.21587 13.0892 6.91077C12.7841 6.6057 12.3016 6.58685 11.9742 6.8538L11.9108 6.91077L9.99999 8.82154L8.08918 6.91077L8.02571 6.8538Z"
        fill="var(--color-secondary)"
      />
    </svg>
  );
}

export default async function HomePage() {
  const { data: homepageData } =
    readMarkdownEntry<HomepageData>("homepage/-index.md");
  const { data: pricingData } =
    readMarkdownEntry<PricingData>("pricing/-index.md");
  const { data: featuredProjects } = await getFeaturedProjects(3);

  return (
    <>
      {/* Hero Banner */}
      <section className="section-ph relative overflow-hidden">
        <div className="container relative">
          <div className="absolute top-0 left-0 w-full pointer-events-none">
            <div className="h-100 w-full overflow-hidden -translate-y-10">
              <canvas className="heroSporeCanvas w-full" />
            </div>
          </div>
          <div className="row justify-center">
            <div className="mb-20 text-center relative">
              <h1
                className="mb-8 lg:col-9 mx-auto text-h3 lg:text-h1 hasHighlight"
                dangerouslySetInnerHTML={{ __html: homepageData.banner.title }}
              />
              <p className="mb-10 lg:col-6 mx-auto text-lg">
                {homepageData.banner.content}
              </p>
              <div className="flex gap-4 justify-center items-center flex-wrap">
                <Link
                  className="btn btn-primary"
                  href={homepageData.banner.button_primary.link}
                >
                  {homepageData.banner.button_primary.label}
                </Link>
                <Link
                  className="btn btn-outline"
                  href={homepageData.banner.button_secondary.link}
                >
                  {homepageData.banner.button_secondary.label}
                </Link>
              </div>
            </div>
            <div className="col-12">
              <div className="flex justify-center w-full perspective-near xl:perspective-dramatic">
                <VideoShowcase />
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
        <div className="absolute top-0 left-0 flex flex-col gap-6 -z-10 pointer-events-none">
          <svg xmlns="http://www.w3.org/2000/svg" width="567" height="558" fill="none">
            <g opacity=".5">
              <g filter="url(#a-banner)" style={{ mixBlendMode: "plus-lighter" }}>
                <path fill="url(#b-banner)" d="M-20.527-7.51 10.182-43l259.774 233.148-13.283 15.352-277.2-213.01Z" />
              </g>
              <g filter="url(#c-banner)" style={{ mixBlendMode: "plus-lighter" }}>
                <path fill="url(#d-banner)" d="M-52 13.659-20.788-25l267.328 224.459-13.502 16.722-285.04-202.522Z" />
              </g>
              <g filter="url(#e-banner)" style={{ mixBlendMode: "plus-lighter" }}>
                <path fill="url(#f-banner)" d="M-108.079-4.9-66.125-46l290.011 307.352-18.147 17.779-313.818-284.03Z" />
              </g>
              <g filter="url(#g-banner)">
                <ellipse
                  cx="143"
                  cy="252.378"
                  fill="var(--color-primary-light)"
                  fillOpacity=".5"
                  rx="143"
                  ry="252.378"
                  transform="scale(-1 1) rotate(46.133 191.203 -117.756)"
                />
              </g>
            </g>
            <defs>
              <filter id="a-banner" width="338.484" height="296.5" x="-44.527" y="-67" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur result="effect1" stdDeviation="12" />
              </filter>
              <filter id="c-banner" width="346.541" height="289.181" x="-76.001" y="-49" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur result="effect1" stdDeviation="12" />
              </filter>
              <filter id="e-banner" width="379.965" height="373.131" x="-132.079" y="-70" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur result="effect1" stdDeviation="12" />
              </filter>
              <filter id="g-banner" width="914.454" height="906.103" x="-348.178" y="-349.061" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur result="effect1" stdDeviation="125" />
              </filter>
              <linearGradient id="b-banner" x1="-5.173" x2="258.744" y1="-25.255" y2="203.106" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--color-primary)" />
                <stop offset="1" stopColor="var(--color-primary)" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="d-banner" x1="-36.394" x2="235.144" y1="-5.671" y2="213.574" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--color-primary)" />
                <stop offset="1" stopColor="var(--color-primary)" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="f-banner" x1="-87.102" x2="208.568" y1="-25.45" y2="276.359" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--color-primary)" />
                <stop offset="1" stopColor="var(--color-primary)" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>
      <hr className="h-px bg-linear-to-r from-transparent from-10% via-white/50 to-90% to-transparent border-0" />

      {/* Business Challenges */}
      {homepageData.main_features.enable && (
        <section className="section pt-30 xl:pt-37">
          <div className="container">
            <div className="section-container">
              <div className="section-intro centralize">
                <h2
                  className="title hasHighlight"
                  dangerouslySetInnerHTML={{
                    __html: homepageData.main_features.title,
                  }}
                />
                <p className="subtitle">{homepageData.main_features.content}</p>
              </div>
              <div className="section-content">
                <div className="feature-items-group mb-9">
                  {homepageData.main_features.items.slice(0, 3).map((text) => (
                    <div
                      key={text}
                      className="bg-body border border-border px-4 w-full py-2.5 rounded-full flex items-center justify-center relative z-10 gap-x-2"
                    >
                      <ChallengeIcon />
                      <span className="font-semibold text-white text-base sm:text-lg text-center">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="feature-items-group">
                  {homepageData.main_features.items.slice(3).map((text) => (
                    <div
                      key={text}
                      className="bg-body border border-border px-4 w-full py-2.5 rounded-full flex items-center justify-center relative z-10 gap-x-2"
                    >
                      <ChallengeIcon />
                      <span className="font-semibold text-white text-base sm:text-lg text-center">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Four Core Services */}
      {homepageData.value_props.enable && (
        <section className="section relative overflow-hidden">
          <div className="container">
            <div className="section-container">
              <div className="section-intro centralize">
                <h2
                  className="title hasHighlight"
                  dangerouslySetInnerHTML={{
                    __html: homepageData.value_props.title,
                  }}
                />
                <p className="subtitle">{homepageData.value_props.content}</p>
              </div>
              <div className="section-content">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 mb-9">
                  {homepageData.value_props.items.map((item) => (
                    <ValueCard
                      key={item.title}
                      logo={item.logo}
                      title={item.title}
                      list={item.list}
                    />
                  ))}
                </div>
                <div className="text-center">
                  <Link href="/services" className="btn btn-outline">
                    Explore All Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <GradientBlob />
        </section>
      )}

      {/* Capabilities Grid */}
      {homepageData.our_features.enable && (
        <FeaturesGrid ourFeatures={homepageData.our_features} />
      )}

      {/* 5-Step Approach */}
      <BusinessNeeds />

      {/* Multidisciplinary Comparison */}
      <ComparisonRow />

      {/* Featured Portfolio (Dynamic from Supabase) */}
      <section className="section relative">
        <div className="container">
          <div className="section-container">
            <div className="section-intro centralize">
              <h2 className="title hasHighlight">
                Featured <strong>Portfolio</strong>
              </h2>
              <p className="subtitle">
                Selected websites, platforms and published AI research delivered
                with clients and organizations.
              </p>
            </div>
            <div className="section-content">
              {featuredProjects.length > 0 ? (
                <div className="grid gap-7 lg:gap-10">
                  {featuredProjects.map((project) => (
                    <ProjectCardView
                      key={project.id || project.slug}
                      project={project}
                      href={`/portfolio/${project.slug}`}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl bg-light border border-border p-10 text-center text-text-dark">
                  Featured projects will appear here once published.
                </div>
              )}
              <div className="flex justify-center mt-12">
                <Link href="/portfolio" className="btn btn-primary">
                  View All Projects
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Statement */}
      {homepageData.testimonial_quote.enable && (
        <section className="section overflow-hidden">
          <div className="container">
            <div className="section-container">
              <div className="section-intro centralize">
                <h2
                  className="title hasHighlight"
                  dangerouslySetInnerHTML={{
                    __html: homepageData.testimonial_quote.title,
                  }}
                />
              </div>
              <div className="section-content">
                <hr className="h-px bg-linear-to-r from-transparent from-5% via-white/40 to-95% to-transparent border-0" />
                <div className="relative max-w-220 mx-auto">
                  <blockquote className="text-center text-h6 text-white p-6 xl:p-10 xl:px-15 border-x border-text/20">
                    {homepageData.testimonial_quote.quote}
                  </blockquote>
                  <div className="size-2 bg-white absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2" />
                  <div className="size-2 bg-white absolute right-0 top-0 translate-x-1/2 -translate-y-1/2" />
                  <div className="size-2 bg-white absolute left-0 bottom-0 -translate-x-1/2 translate-y-1/2" />
                  <div className="size-2 bg-white absolute right-0 bottom-0 translate-x-1/2 translate-y-1/2" />
                </div>
                <hr className="h-px bg-linear-to-r from-transparent from-5% via-white/40 to-95% to-transparent border-0" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Clients & Collaborators */}
      <BrandsCarousel />

      {/* Company Stats + IEEE Research Highlight */}
      {homepageData.single_testimonial.enable && (
        <section className="section relative max-lg:overflow-hidden">
          <div className="container">
            <div className="section-container">
              <div className="section-content">
                <div className="row g-4 items-center">
                  <div className="lg:col-5">
                    <div className="flex flex-col">
                      {homepageData.single_testimonial.stats.map((stat, i) => (
                        <div
                          key={stat.label}
                          className={`blob-message relative z-${i + 1} ${
                            i === 1 ? "lg:w-10/12" : ""
                          }`}
                        >
                          <span className="font-semibold text-white">
                            {stat.value}
                          </span>{" "}
                          {stat.label}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-7 max-lg:mt-10">
                    <div className="rounded-4xl corner-squircle bg-light border border-border px-7 py-10 lg:p-12">
                      {homepageData.single_testimonial.testimonial.badge && (
                        <span className="inline-block px-3.5 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-medium mb-6">
                          {homepageData.single_testimonial.testimonial.badge}
                        </span>
                      )}
                      <p className="text-h6 text-white leading-relaxed">
                        {homepageData.single_testimonial.testimonial.quote}
                      </p>
                      <div className="mt-10 flex items-center justify-between flex-wrap gap-4">
                        <div>
                          <h3 className="text-base font-primary font-semibold text-white">
                            {homepageData.single_testimonial.testimonial.name}
                          </h3>
                          <p className="text-text-dark text-sm">
                            {homepageData.single_testimonial.testimonial.company}
                          </p>
                        </div>
                        {homepageData.single_testimonial.testimonial.link && (
                          <Link
                            href={homepageData.single_testimonial.testimonial.link}
                            className="btn btn-outline btn-sm"
                          >
                            {homepageData.single_testimonial.testimonial
                              .link_label ?? "Learn More"}
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute top-0 lg:bottom-0 grid place-items-center size-full lg:translate-y-20 -z-10 pointer-events-none">
            <div className="size-180 xl:size-300 bg-radial from-primary-light/60 to-transparent from-0% to-70% rounded-full" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-180">
              <div className="h-100 w-full overflow-hidden">
                <canvas className="heroSporeCanvas w-full" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3-Step Working Process */}
      {homepageData.growth_process.enable && (
        <section className="section-box max-lg:overflow-hidden pb-16 xl:pb-19 bg-transparent relative isolate overflow-hidden">
          <div className="container">
            <div className="section-container">
              <div className="section-intro centralize">
                <h2
                  className="title hasHighlight"
                  dangerouslySetInnerHTML={{
                    __html: homepageData.growth_process.title,
                  }}
                />
              </div>
              <div className="section-content">
                <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 xl:gap-16">
                  {homepageData.growth_process.items.map((item) => (
                    <ProcessCard
                      key={item.title}
                      logo={item.logo}
                      title={item.title}
                      content={item.content}
                    />
                  ))}
                </div>
                {homepageData.growth_process.button.enable && (
                  <div className="flex justify-center mt-10 xl:mt-18">
                    <Link
                      href={homepageData.growth_process.button.link}
                      className="btn btn-primary"
                    >
                      {homepageData.growth_process.button.label}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="absolute inset-x-0 top-0 -z-10 pointer-events-none">
            <svg className="w-full" viewBox="0 0 1920 1099" fill="none">
              <path
                d="M960 1.5C1224.88 1.5 1464.62 62.943 1638.08 162.205C1811.58 261.491 1918.5 398.425 1918.5 549.356C1918.5 700.287 1811.58 837.222 1638.08 936.508C1464.62 1035.77 1224.88 1097.21 960 1097.21C695.116 1097.21 455.383 1035.77 281.923 936.508C108.42 837.222 1.50012 700.287 1.5 549.356C1.5 398.425 108.42 261.491 281.923 162.205C455.383 62.943 695.116 1.5 960 1.5Z"
                fill="black"
                stroke="url(#paint0_linear_proc)"
                strokeWidth="3"
              />
              <defs>
                <linearGradient id="paint0_linear_proc" x1="960" y1="0" x2="960" y2="84.3521" gradientUnits="userSpaceOnUse">
                  <stop stopColor="var(--color-primary-light)" />
                  <stop offset="1" stopColor="var(--color-body)" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="absolute inset-0 grid place-items-center size-full -z-10 pointer-events-none">
            <div className="size-225 bg-radial from-primary-light/30 to-transparent from-0% to-70% rounded-full" />
          </div>
        </section>
      )}

      {/* Our Story */}
      <OurStory />

      {/* Technologies & Tools */}
      {homepageData.integrations.enable && (
        <section className="section relative isolate max-md:overflow-hidden">
          <div className="container-sm">
            <div className="section-container">
              <div className="section-intro centralize">
                <h2
                  className="title hasHighlight"
                  dangerouslySetInnerHTML={{
                    __html: homepageData.integrations.title,
                  }}
                />
                {homepageData.integrations.subtitle && (
                  <p className="subtitle">{homepageData.integrations.subtitle}</p>
                )}
              </div>
              <div className="section-content">
                <div className="flex items-center justify-center flex-wrap gap-3 sm:gap-0 sm:[&>div]:-ml-3">
                  {homepageData.integrations.items.map((item) => (
                    <div
                      key={item.alt}
                      className="size-32 bg-text-light/10 backdrop-blur-xl border border-white/10 rounded-full flex flex-col items-center justify-center gap-2 hover:border-primary/50 hover:bg-primary/15 transition-colors duration-200"
                    >
                      {item.icon && (
                        <DynamicIcon
                          icon={item.icon}
                          className="size-6 text-primary"
                        />
                      )}
                      <span className="text-xs font-medium text-white text-center px-2">
                        {item.label ?? item.alt}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="text-center mt-10">
                  <Link href="/integrations" className="btn btn-outline btn-sm">
                    View Capabilities Stack
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 grid place-items-center size-full -z-10 pointer-events-none">
            <div className="size-180 xl:size-225 bg-radial from-primary-light/40 to-transparent from-0% to-70% rounded-full" />
          </div>
        </section>
      )}

      {/* Project Inquiry */}
      {homepageData.lead_generation.enable && (
        <LeadGeneration leadGeneration={homepageData.lead_generation} />
      )}

      {/* Pricing Preview */}
      {homepageData.pricing.enable && (
        <PricingSection
          data={pricingData}
          title={homepageData.pricing.title}
          content={homepageData.pricing.content}
        />
      )}

      <TestimonialSection />
      <FaqSection />
      <CallToAction />
    </>
  );
}
