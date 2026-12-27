import type { Metadata } from "next";
import Link from "next/link";
import DynamicIcon from "@/components/helpers/DynamicIcon";
import ProjectCardView from "@/components/portfolio/ProjectCardView";
import BrandsCarousel from "@/components/site/BrandsCarousel";
import BusinessNeeds from "@/components/site/BusinessNeeds";
import CallToAction from "@/components/site/CallToAction";
import ComparisonRow from "@/components/site/ComparisonRow";
import DotWavePattern from "@/components/site/DotWavePattern";
import FaqSection from "@/components/site/FaqSection";
import LeadGeneration from "@/components/site/LeadGeneration";
import OurStory from "@/components/site/OurStory";
import PricingSection from "@/components/site/PricingSection";
import TestimonialSection from "@/components/site/TestimonialSection";
import { readMarkdownEntry } from "@/lib/content";
import { getFeaturedProjects } from "@/lib/projects";
import type { HomepageData, PricingData } from "@/types";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Levithon Labs | Software Development, AI & Creative Agency in Nepal",
  description:
    "Levithon Labs is a Nepal-based technology and creative agency offering software development, artificial intelligence, multimedia production and digital marketing services.",
};

const SERVICE_PATHS = [
  "/services/software",
  "/services/ai",
  "/services/multimedia",
  "/services/strategy",
];

const SERVICE_ICONS = ["FaCode", "FaBrain", "FaPalette", "FaChartLine"];

export default async function HomePage() {
  const { data: homepageData } =
    readMarkdownEntry<HomepageData>("homepage/-index.md");
  const { data: pricingData } =
    readMarkdownEntry<PricingData>("pricing/-index.md");
  const { data: featuredProjects } = await getFeaturedProjects(3);

  const heroWorkItems = [
    {
      title: "IM Cultural Village",
      tag: "Hospitality Website",
      meta: "Nepal",
      href: "/portfolio/im-cultural-village",
    },
    {
      title: "Zexolt",
      tag: "NFC & SaaS Platform",
      meta: "Digital Identity",
      href: "/portfolio/zexolt",
    },
    {
      title: "Lash With Me",
      tag: "Booking & Brand Website",
      meta: "Sydney, Australia",
      href: "/portfolio/lash-with-me",
    },
    {
      title: "Ear Biometric Identification",
      tag: "IEEE IC-CGU 2025",
      meta: "AI Research",
      href: "/portfolio/ear-biometric-identification",
    },
  ];

  return (
    <>
      {/* 1. Bright Light-Orange & White Split Hero */}
      <section className="ll-navy-band relative overflow-hidden border-b pt-28 pb-24 lg:pt-36 lg:pb-28">
        <DotWavePattern className="absolute right-0 top-16 w-[440px] lg:w-[540px] opacity-85" />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full ll-band-pill text-xs font-semibold uppercase tracking-wider mb-6">
                <span className="size-2 rounded-full bg-[var(--ll-orange)]" />
                Technology Lab &amp; Creative Studio · Nepal
              </span>

              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold ll-band-heading leading-[1.08] mb-6 hasHighlight"
                dangerouslySetInnerHTML={{ __html: homepageData.banner.title }}
              />

              <p className="text-base sm:text-lg ll-band-body max-w-xl leading-relaxed mb-8">
                {homepageData.banner.content}
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <Link
                  href={homepageData.banner.button_primary.link}
                  className="btn btn-primary"
                >
                  {homepageData.banner.button_primary.label}
                </Link>
                <Link
                  href={homepageData.banner.button_secondary.link}
                  className="btn btn-outline-light"
                >
                  {homepageData.banner.button_secondary.label}
                </Link>
              </div>

              {/* Inline Credibility Stats */}
              <div className="flex flex-wrap gap-x-10 gap-y-4 pt-6 border-t ll-band-divider">
                {homepageData.single_testimonial.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-secondary font-bold text-2xl sm:text-3xl ll-band-heading leading-none">
                      {stat.value}
                    </div>
                    <div className="text-xs ll-band-muted mt-1.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Selected Work Panel */}
            <div className="lg:col-span-5">
              <div className="ll-band-panel rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-5 pb-4 border-b ll-band-divider">
                  <span className="text-xs font-semibold uppercase tracking-wider ll-band-accent">
                    Selected Work
                  </span>
                  <Link
                    href="/portfolio"
                    className="text-xs font-semibold ll-band-heading hover:text-[var(--ll-orange)] transition-colors"
                  >
                    View All →
                  </Link>
                </div>
                <div className="space-y-3">
                  {heroWorkItems.map((item, idx) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group ll-band-tile flex items-center justify-between gap-4 rounded-xl px-4 py-3.5"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[11px] font-semibold ll-band-accent uppercase tracking-wider">
                          <span>0{idx + 1}</span>
                          <span>·</span>
                          <span className="truncate">{item.tag}</span>
                        </div>
                        <div className="ll-band-heading font-bold text-[15px] mt-0.5 truncate group-hover:text-[var(--ll-orange)] transition-colors">
                          {item.title}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[11px] ll-band-muted block">
                          {item.meta}
                        </span>
                        <span className="ll-band-accent text-sm font-bold">
                          →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-[#F28430] via-[#FDBA74] to-transparent" />
      </section>

      {/* 2. Paxus-Style Dual Audience Pathway Strip */}
      <section className="relative z-20 -mt-10 pb-6">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-4">
            <Link
              href="/contact"
              className="group ll-card ll-card-hover p-6 sm:p-7 flex items-center justify-between gap-5 border-l-4 border-l-[var(--ll-orange)]"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ll-orange)] block mb-1">
                  For Businesses &amp; Startups
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-[var(--ll-ink)] group-hover:text-[var(--ll-orange)] transition-colors">
                  Build a website, app or SaaS platform
                </h2>
                <p className="text-sm text-[var(--ll-muted)] mt-1">
                  Fixed proposals &amp; milestone-based delivery in NPR or USD.
                </p>
              </div>
              <span className="size-10 rounded-lg bg-[var(--ll-orange-soft)] text-[var(--ll-orange)] flex items-center justify-center shrink-0 font-bold group-hover:translate-x-0.5 transition-transform">
                →
              </span>
            </Link>

            <Link
              href="/services"
              className="group ll-card ll-card-hover p-6 sm:p-7 flex items-center justify-between gap-5 border-l-4 border-l-[var(--ll-teal)]"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ll-teal)] block mb-1">
                  For Organizations &amp; Innovators
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-[var(--ll-ink)] group-hover:text-[var(--ll-teal)] transition-colors">
                  Explore AI research, branding &amp; strategy
                </h2>
                <p className="text-sm text-[var(--ll-muted)] mt-1">
                  Applied AI, multimedia production &amp; digital growth under one roof.
                </p>
              </div>
              <span className="size-10 rounded-lg bg-[var(--ll-mist)] text-[var(--ll-teal)] flex items-center justify-center shrink-0 font-bold group-hover:translate-x-0.5 transition-transform">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Four Core Services */}
      {homepageData.value_props.enable && (
        <section className="section">
          <div className="container">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <span className="ll-eyebrow mb-3">Our Specialisations</span>
                <h2
                  className="text-3xl lg:text-4xl font-bold hasHighlight mb-3"
                  dangerouslySetInnerHTML={{
                    __html: homepageData.value_props.title,
                  }}
                />
                <p className="text-[var(--ll-body)]">
                  {homepageData.value_props.content}
                </p>
              </div>
              <Link href="/services" className="btn btn-outline btn-sm shrink-0">
                All Services →
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {homepageData.value_props.items.map((item, idx) => (
                <div
                  key={item.title}
                  data-reveal
                  className="ll-card ll-card-hover p-6 flex flex-col justify-between relative overflow-hidden"
                >
                  <div
                    className={`h-1 w-full absolute top-0 left-0 ${
                      idx % 2 === 0
                        ? "bg-[var(--ll-orange)]"
                        : "bg-[var(--ll-teal)]"
                    }`}
                  />
                  <div>
                    <div className="size-11 rounded-lg bg-[var(--ll-mist)] border border-[var(--ll-border)] flex items-center justify-center mb-5">
                      <DynamicIcon
                        icon={SERVICE_ICONS[idx] ?? "FaCode"}
                        className={`size-5 ${
                          idx % 2 === 0
                            ? "text-[var(--ll-orange)]"
                            : "text-[var(--ll-teal)]"
                        }`}
                      />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--ll-ink)] mb-4 leading-snug">
                      {item.title}
                    </h3>
                    <ul className="space-y-2 mb-6">
                      {item.list?.map((point) => (
                        <li
                          key={point}
                          className="text-sm text-[var(--ll-body)] flex items-start gap-2"
                        >
                          <span className="text-[var(--ll-teal)] mt-0.5">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={SERVICE_PATHS[idx] ?? "/services"}
                    className="text-xs font-semibold text-[var(--ll-ink)] hover:text-[var(--ll-orange)] inline-flex items-center gap-1 pt-4 border-t border-[var(--ll-border)] transition-colors"
                  >
                    Explore discipline →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Clients & Collaborators */}
      <BrandsCarousel />

      {/* 5. Featured Portfolio (Dynamic ISR) */}
      <section className="section">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="ll-eyebrow mb-3">Featured Work</span>
              <h2 className="text-3xl lg:text-4xl font-bold hasHighlight mb-3">
                Featured <strong>Portfolio</strong>
              </h2>
              <p className="text-[var(--ll-body)]">
                Selected websites, platforms and published AI research delivered
                with clients and organizations across Nepal and Australia.
              </p>
            </div>
            <Link href="/portfolio" className="btn btn-primary btn-sm shrink-0">
              View All Projects →
            </Link>
          </div>

          {featuredProjects.length > 0 ? (
            <div className="grid gap-6">
              {featuredProjects.map((project) => (
                <ProjectCardView
                  key={project.id || project.slug}
                  project={project}
                  href={`/portfolio/${project.slug}`}
                />
              ))}
            </div>
          ) : (
            <div className="ll-card p-10 text-center text-[var(--ll-muted)]">
              Featured projects will appear here once published.
            </div>
          )}
        </div>
      </section>

      {/* 6. Light-Orange Credibility & IEEE Research Highlight Band */}
      {homepageData.single_testimonial.enable && (
        <section className="section ll-navy-band border-y relative overflow-hidden">
          <DotWavePattern className="absolute right-0 top-0 w-[400px] opacity-65" />
          <div className="container relative z-10">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                {homepageData.single_testimonial.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="ll-band-panel rounded-xl p-6"
                  >
                    <div className="font-secondary font-bold text-3xl lg:text-4xl ll-band-accent">
                      {stat.value}
                    </div>
                    <p className="text-sm ll-band-body mt-1.5">{stat.label}</p>
                  </div>
                ))}
                <div className="ll-band-panel rounded-xl p-6">
                  <div className="font-secondary font-bold text-3xl lg:text-4xl ll-band-heading">
                    2026
                  </div>
                  <p className="text-sm ll-band-body mt-1.5">Established</p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="ll-band-panel rounded-2xl p-8 lg:p-10">
                  <span className="inline-block px-3 py-1 rounded ll-band-pill text-xs font-semibold mb-5">
                    {homepageData.single_testimonial.testimonial.badge}
                  </span>
                  <p className="text-lg sm:text-xl ll-band-heading leading-relaxed font-medium mb-6">
                    {homepageData.single_testimonial.testimonial.quote}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t ll-band-divider">
                    <div>
                      <div className="ll-band-heading font-bold">
                        {homepageData.single_testimonial.testimonial.name}
                      </div>
                      <div className="text-xs ll-band-muted">
                        {homepageData.single_testimonial.testimonial.company}
                      </div>
                    </div>
                    {homepageData.single_testimonial.testimonial.link && (
                      <Link
                        href={homepageData.single_testimonial.testimonial.link}
                        className="btn btn-primary btn-sm"
                      >
                        {homepageData.single_testimonial.testimonial.link_label ??
                          "Read Summary"}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. Challenges + 5-Step Approach */}
      <BusinessNeeds />

      {/* 8. Multidisciplinary Advantage */}
      <ComparisonRow />

      {/* 9. Our Story */}
      <OurStory />

      {/* 10. Capabilities Strip */}
      {homepageData.integrations.enable && (
        <section className="section pt-6">
          <div className="container">
            <div className="ll-card p-8 lg:p-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <span className="ll-eyebrow mb-2">Capabilities Stack</span>
                  <h2
                    className="text-2xl lg:text-3xl font-bold hasHighlight"
                    dangerouslySetInnerHTML={{
                      __html: homepageData.integrations.title,
                    }}
                  />
                </div>
                <Link href="/integrations" className="btn btn-outline btn-sm shrink-0">
                  Full Stack →
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {homepageData.integrations.items.map((item) => (
                  <div
                    key={item.alt}
                    className="rounded-lg bg-[var(--ll-mist)] border border-[var(--ll-border)] py-5 px-2 flex flex-col items-center justify-center gap-2 hover:border-[var(--ll-teal)] transition-colors"
                  >
                    {item.icon && (
                      <DynamicIcon
                        icon={item.icon}
                        className="size-5 text-[var(--ll-teal)]"
                      />
                    )}
                    <span className="text-xs font-semibold text-[var(--ll-ink)] text-center">
                      {item.label ?? item.alt}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 11. Project Inquiry Navy Split Band */}
      {homepageData.lead_generation.enable && (
        <LeadGeneration leadGeneration={homepageData.lead_generation} />
      )}

      {/* 12. Pricing Preview */}
      {homepageData.pricing.enable && (
        <PricingSection
          data={pricingData}
          title={homepageData.pricing.title}
          content={homepageData.pricing.content}
        />
      )}

      {/* 13. Principles & Research */}
      <TestimonialSection />

      {/* 14. FAQ */}
      <FaqSection />

      {/* 15. Final Corporate CTA */}
      <CallToAction />
    </>
  );
}
