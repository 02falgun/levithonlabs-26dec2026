import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  FaArrowUpRightFromSquare,
  FaBolt,
  FaEnvelope,
  FaLocationDot,
  FaPhone,
} from "react-icons/fa6";
import DynamicIcon from "@/components/helpers/DynamicIcon";
import ProjectCardView from "@/components/portfolio/ProjectCardView";
import CallToAction from "@/components/site/CallToAction";
import ContactForm from "@/components/site/ContactForm";
import FaqSection from "@/components/site/FaqSection";
import HaptoPricingSplit from "@/components/site/HaptoPricingSplit";
import OdometerCounter from "@/components/site/OdometerCounter";
import ScrollScrubText from "@/components/site/ScrollScrubText";
import SectionIndex, { SlashLoader } from "@/components/site/SectionIndex";
import ServiceMotionMark from "@/components/site/ServiceMotionMark";
import config from "@/config/config.json";
import { readMarkdownEntry } from "@/lib/content";
import { getPublishedProjects } from "@/lib/projects";
import type {
  BrandsSection,
  BusinessNeedsSection,
  HomepageData,
  OurStorySection,
  PricingData,
  TestimonialSection as TestimonialSectionType,
} from "@/types";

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

const APPROACH_ICONS = ["FaCompass", "FaLayerGroup", "FaCode", "FaRocket"];

export default async function HomePage() {
  const { data: homepageData } =
    readMarkdownEntry<HomepageData>("homepage/-index.md");
  const { data: pricingData } =
    readMarkdownEntry<PricingData>("pricing/-index.md");
  const { data: brandsData } =
    readMarkdownEntry<BrandsSection>("sections/brands.md");
  const { data: storyData } =
    readMarkdownEntry<OurStorySection>("sections/our-story.md");
  const { data: approachData } = readMarkdownEntry<BusinessNeedsSection>(
    "sections/business-needs.md",
  );
  const { data: principlesData } = readMarkdownEntry<TestimonialSectionType>(
    "sections/testimonial.md",
  );
  const { data: allProjects } = await getPublishedProjects();

  const selectedWork = allProjects.slice(0, 5);
  const brandNames = brandsData.names ?? [];
  const marqueeRow = [...brandNames, ...brandNames];
  const marqueeRowReverse = [...brandNames].reverse().concat([...brandNames].reverse());
  const approachCards = approachData.items.slice(0, 4);
  const founderInitials = storyData.ceo.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <>
      {/* ── HERO (Light Orange & White Split Display + Parallax Atrium) ── */}
      <section className="hp-dark-band min-h-[88svh] flex flex-col justify-between pt-32 pb-10 lg:pt-40 lg:pb-12 relative overflow-hidden">
        <img
          src="/images/hapto-hero-bg.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          data-parallax="48"
          className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hp-hero-scrim"
        />
        <div className="container my-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-9" data-hero-enter>
              <h1 className="font-secondary font-bold text-[var(--hp-band-ink)] text-[64px] sm:text-[108px] lg:text-[148px] xl:text-[184px] leading-[0.88] tracking-[-0.045em]">
                <span className="inline-flex items-start">
                  Levithon
                  <span
                    className="inline-flex items-center justify-center size-6 sm:size-8 rounded-full border-[1.5px] border-[var(--hp-accent-text)] text-[var(--hp-accent-text)] text-[11px] sm:text-sm font-bold leading-none ml-1 mt-1.5 sm:mt-3"
                    aria-hidden="true"
                  >
                    ®
                  </span>
                </span>
                <span className="block text-[var(--hp-accent-text)]">labs</span>
              </h1>
            </div>

            <div className="lg:col-span-3 lg:pb-3 space-y-6" data-hero-enter>
              <p className="text-[var(--hp-ink)] text-base font-medium leading-relaxed">
                {homepageData.banner.content}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn btn-primary">
                  Start a project
                  <FaArrowUpRightFromSquare className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hero Strip */}
        <div className="container pt-14 mt-auto relative z-10" data-hero-enter>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[var(--hp-band-border)]">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-[var(--hp-band-muted)]">
              <span>© {config.params.established} — Levithon Labs</span>
              <SlashLoader count={5} />
              <span className="hidden sm:inline">Janakpurdham, Nepal</span>
            </div>

            {/* Real Company Credentials Pill */}
            <div className="inline-flex flex-wrap items-center gap-4 px-5 py-2.5 rounded-full bg-[var(--hp-surface)]/92 border border-[var(--hp-band-border)] backdrop-blur-sm">
              {homepageData.single_testimonial.stats.map((stat, idx) => (
                <div key={stat.label} className="flex items-center gap-2 text-xs">
                  {idx > 0 && <span className="text-[var(--hp-band-border)]">·</span>}
                  <span className="font-secondary font-bold text-sm text-[var(--hp-ink)]">
                    {stat.value}
                  </span>
                  <span className="text-[var(--hp-muted)]">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ( + 01 ) OUR STORY (White #FFFFFF + Scroll-Scrub Text) ──────── */}
      <section className="section hp-light-band pb-12 lg:pb-16">
        <div className="container">
          <SectionIndex label="Our Story" index="01" />

          <div className="grid lg:grid-cols-12 gap-8 items-start mb-12">
            {/* Compact Founder Card */}
            <div data-reveal className="lg:col-span-3 hp-card p-5 max-w-xs">
              <div className="flex items-center gap-4">
                <div className="size-16 rounded-xl bg-[var(--hp-accent)] text-[var(--hp-accent-on)] font-secondary font-bold text-xl flex items-center justify-center shrink-0">
                  {founderInitials || "LL"}
                </div>
                <div>
                  <p className="font-bold text-[var(--hp-ink)] text-sm">
                    {storyData.ceo.name}
                  </p>
                  <p className="text-xs text-[var(--hp-eyebrow)] mt-0.5">
                    {storyData.ceo.role}
                  </p>
                </div>
              </div>
            </div>

            {/* Large Per-Character Scroll-Scrub Statement (Hapto signature) */}
            <div className="lg:col-span-9 space-y-7">
              <ScrollScrubText
                primaryText="We bring together software engineering, AI research and creative production"
                secondaryText="to build meaningful digital products and lasting brand experiences for growing businesses."
                className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.14] tracking-[-0.025em]"
              />
              <Link href="/about" className="btn btn-outline">
                About us
                <FaArrowUpRightFromSquare className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 3-Column Bento Row */}
          <div className="grid lg:grid-cols-12 gap-5">
            {/* Odometer KPI Card */}
            <div
              data-reveal
              className="lg:col-span-3 hp-card p-8 flex flex-col justify-between min-h-60"
            >
              <p className="text-xs uppercase tracking-[0.06em] text-[var(--hp-eyebrow)]">
                Projects Completed
              </p>
              <div className="mt-8">
                <OdometerCounter
                  value={14}
                  suffix="+"
                  className="font-secondary font-bold text-6xl lg:text-7xl text-[var(--hp-ink)] tracking-tight"
                  suffixClassName="text-[var(--hp-accent-text)]"
                />
              </div>
              <p className="text-xs text-[var(--hp-muted)] mt-4">
                Across Nepal &amp; Australia
              </p>
            </div>

            {/* Highlight Research Card */}
            <div
              data-reveal
              className="lg:col-span-5 hp-card p-8 flex flex-col justify-between min-h-60"
            >
              <span className="font-secondary font-bold text-5xl text-[var(--hp-accent-text)] leading-none" aria-hidden="true">
                “
              </span>
              <p className="text-lg sm:text-xl font-semibold leading-snug text-[var(--hp-ink)] my-4">
                Peer-reviewed AI research published at IEEE IC-CGU 2025,{" "}
                <span className="hp-two-tone-muted">
                  evaluating pretrained convolutional neural networks for ear
                  biometric identification.
                </span>
              </p>
              <div className="flex items-center justify-between gap-4 pt-4 border-t border-[var(--hp-border)]">
                <span className="text-xs font-medium text-[var(--hp-eyebrow)]">
                  IEEE Xplore · Bhubaneswar, India
                </span>
                <Link
                  href="/portfolio/ear-biometric-identification"
                  className="text-xs font-semibold text-[var(--hp-accent-text)] hover:underline shrink-0 inline-flex items-center gap-1"
                >
                  Read summary
                  <FaArrowUpRightFromSquare className="size-2.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Dual-Row Opposing Infinite Brand Marquee (with soft edge fade masks) */}
            <div
              data-reveal
              className="lg:col-span-4 hp-card p-8 flex flex-col justify-between min-h-60 overflow-hidden"
            >
              <p className="text-xs uppercase tracking-[0.06em] text-[var(--hp-eyebrow)] mb-6">
                Clients &amp; Collaborators
              </p>
              <div className="space-y-3 -mx-8">
                <div className="hp-marquee-mask">
                  <div className="hp-marquee-track gap-3 px-4">
                    {marqueeRow.map((name, i) => (
                      <span
                        key={`r1-${i}`}
                        className="px-4 py-2 rounded-full border border-[var(--hp-border)] bg-[var(--hp-canvas)] text-xs font-semibold text-[var(--hp-ink)] whitespace-nowrap"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="hp-marquee-mask">
                  <div className="hp-marquee-track-reverse gap-3 px-4">
                    {marqueeRowReverse.map((name, i) => (
                      <span
                        key={`r2-${i}`}
                        className="px-4 py-2 rounded-full border border-[var(--hp-border)] bg-[var(--hp-soft)] text-xs font-semibold text-[var(--hp-ink)] whitespace-nowrap"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-[var(--hp-muted)] mt-5">
                Trusted by organizations in Nepal &amp; Australia
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── ( + 02 ) WORK SHOWCASE (White #FFFFFF — All 5 Projects) ─────── */}
      <section className="section hp-light-band pt-10 lg:pt-12">
        <div className="container">
          <SectionIndex label="Work Showcase" index="02" />

          <div className="text-center mb-12" data-reveal>
            <h2 className="text-4xl sm:text-5xl lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.08]">
              Selected work{" "}
              <sup className="text-lg sm:text-2xl text-[var(--hp-muted)] font-medium ml-1 tabular-nums">
                ({String(selectedWork.length).padStart(2, "0")})
              </sup>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {selectedWork.map((project, idx) => (
              <ProjectCardView
                key={project.id || project.slug}
                project={project}
                href={`/portfolio/${project.slug}`}
                index={idx}
                featuredWide={selectedWork.length % 2 === 1 && idx === selectedWork.length - 1}
              />
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <Link href="/portfolio" className="btn btn-outline">
              View all projects
              <FaArrowUpRightFromSquare className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── ( + 03 ) DIGITAL SERVICES (Soft Light Orange + Live Wireframes) */}
      {homepageData.value_props.enable && (
        <section className="section hp-grain-band">
          <div className="container">
            <SectionIndex label="Digital Services" index="03" dark />

            <div className="text-center max-w-3xl mx-auto mb-14" data-reveal>
              <h2 className="text-4xl sm:text-5xl lg:text-[60px] font-bold leading-[1.08] tracking-[-0.03em]">
                All-in-One{" "}
                <span className="hp-two-tone-muted block sm:inline">
                  Creative Solutions
                </span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {homepageData.value_props.items.map((service, idx) => (
                <article
                  key={service.title}
                  data-reveal
                  className="hp-dark-card p-8 sm:p-10 flex flex-col justify-between min-h-80 group hover:border-[var(--hp-accent)] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-8">
                      <span className="text-[var(--hp-accent-text)] font-bold text-sm">
                        //
                      </span>
                      <span className="text-[var(--hp-muted)] tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-[var(--hp-ink)] mb-6">
                      {service.title}
                    </h3>

                    <ul className="space-y-3 mb-8">
                      {(service.list ?? []).map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-sm sm:text-[15px] text-[var(--hp-body)]"
                        >
                          <FaBolt
                            className="size-3.5 text-[var(--hp-accent-text)] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-5 border-t border-[var(--hp-border)]">
                    {/* Live animating wireframe SVG mark (Hapto signature) */}
                    <ServiceMotionMark variant={(idx % 4) as 0 | 1 | 2 | 3} />
                    <Link
                      href={SERVICE_PATHS[idx] ?? "/services"}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--hp-ink)] group-hover:text-[var(--hp-accent-text)] hp-link-ease"
                    >
                      Explore
                      <FaArrowUpRightFromSquare className="size-3" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── ( + 04 ) STANDARDS & RESEARCH (White #FFFFFF + Odometer) ───── */}
      {principlesData.enable && (
        <section className="section hp-light-band">
          <div className="container">
            <SectionIndex label="Standards & Research" index="04" />

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12" data-reveal>
              <h2 className="text-4xl sm:text-5xl lg:text-[60px] font-bold leading-[1.08] tracking-[-0.03em] max-w-2xl">
                Built on clarity{" "}
                <span className="hp-two-tone-muted">and real craft</span>
              </h2>
              <div className="hp-card px-6 py-4 inline-flex items-center gap-5 self-start lg:self-auto">
                <div>
                  <div className="font-secondary font-bold text-2xl text-[var(--hp-ink)]">
                    8 Team
                  </div>
                  <div className="text-xs text-[var(--hp-eyebrow)]">
                    Multidisciplinary Studio
                  </div>
                </div>
                <span className="h-8 w-[1px] bg-[var(--hp-border)]" />
                <div>
                  <div className="font-secondary font-bold text-2xl text-[var(--hp-accent-text)]">
                    IEEE
                  </div>
                  <div className="text-xs text-[var(--hp-eyebrow)]">
                    IC-CGU 2025
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Leading Stat Card */}
              <div data-reveal className="hp-card p-8 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex -space-x-2">
                    {["KT", "CT", "RS", "ST"].map((init) => (
                      <span
                        key={init}
                        className="size-9 rounded-full bg-[var(--hp-peach)] text-[var(--hp-ink)] border-2 border-[var(--hp-surface)] text-[11px] font-bold inline-flex items-center justify-center"
                      >
                        {init}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs font-medium text-[var(--hp-muted)]">
                    8 specialists in total
                  </p>
                </div>
                <div className="mt-10">
                  <p className="text-xs uppercase tracking-[0.06em] text-[var(--hp-eyebrow)] mb-2">
                    Reaching Across
                  </p>
                  <OdometerCounter
                    value={5}
                    suffix="+"
                    className="font-secondary font-bold text-5xl text-[var(--hp-ink)]"
                    suffixClassName="text-[var(--hp-accent-text)]"
                  />
                  <p className="text-xs text-[var(--hp-body)] mt-2">
                    Cities served in Nepal &amp; abroad
                  </p>
                </div>
              </div>

              {principlesData.testimonials.slice(0, 3).map((item) => (
                <div
                  key={item.name}
                  data-reveal
                  className="hp-card p-7 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-secondary font-bold text-4xl text-[var(--hp-accent-text)] leading-none block mb-4">
                      “
                    </span>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--hp-ink)] font-medium">
                      {item.content}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[var(--hp-border)] flex items-center justify-between gap-2">
                    <div>
                      <p className="font-bold text-sm text-[var(--hp-ink)]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[var(--hp-eyebrow)]">
                        {item.designation}
                      </p>
                    </div>
                    {item.link && (
                      <Link
                        href={item.link}
                        className="text-xs font-semibold text-[var(--hp-accent-text)] hover:underline shrink-0 inline-flex items-center gap-1"
                      >
                        Read
                        <FaArrowUpRightFromSquare className="size-2.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── ( + 05 ) PRICING (White #FFFFFF) ───────────────────────────── */}
      <section className="section hp-light-band pt-4">
        <div className="container">
          <SectionIndex label="Pricing" index="05" />

          <div className="text-center max-w-2xl mx-auto mb-12" data-reveal>
            <h2 className="text-4xl sm:text-5xl lg:text-[60px] font-bold leading-[1.08] tracking-[-0.03em]">
              Scalable plans for{" "}
              <span className="hp-two-tone-muted">growing brands</span>
            </h2>
          </div>

          <HaptoPricingSplit data={pricingData} />
        </div>
      </section>

      {/* ── ( + 06 ) OUR APPROACH (Parallax Stone Seam + 4 White Cards) ── */}
      <section className="section hp-dark-band relative overflow-hidden">
        <img
          src="/images/hapto-approach-bg.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          data-parallax="36"
          className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hp-approach-scrim"
        />
        <div className="container relative z-10">
          <SectionIndex label="Our Approach" index="06" dark />

          <div className="text-center max-w-3xl mx-auto mb-14" data-reveal>
            <h2 className="text-4xl sm:text-5xl lg:text-[60px] font-bold leading-[1.08] tracking-[-0.03em]">
              We don&apos;t guess.{" "}
              <span className="hp-two-tone-muted block sm:inline">
                We build with intent
              </span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {approachCards.map((step, idx) => (
              <div
                key={step.number}
                data-reveal
                className="hp-card p-7 flex flex-col justify-between min-h-60"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="size-11 rounded-xl bg-[var(--hp-soft)] text-[var(--hp-accent-text)] inline-flex items-center justify-center">
                    <DynamicIcon
                      icon={APPROACH_ICONS[idx] ?? "FaCode"}
                      className="size-5"
                    />
                  </span>
                  <span className="text-xs font-semibold text-[var(--hp-muted)] tabular-nums">
                    {step.number}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[var(--hp-ink)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[var(--hp-body)] leading-relaxed">
                    {step.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ( + 07 ) FAQ (White #FFFFFF) ───────────────────────────────── */}
      <FaqSection showIndex />

      {/* ── ( + 08 ) GET IN TOUCH (Light Orange & White Split) ─────────── */}
      <section className="section hp-dark-band" id="get-in-touch">
        <div className="container">
          <SectionIndex label="Get In Touch" index="08" dark />

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-8" data-reveal>
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold leading-[1.08] text-[var(--hp-band-ink)] mb-4">
                  Have an idea?{" "}
                  <span className="hp-two-tone-muted">Let&apos;s build it.</span>
                </h2>
                <p className="text-[var(--hp-band-body)] text-base leading-relaxed">
                  Share your goals for a new website, software platform, AI
                  solution or creative project.
                </p>
              </div>

              <div className="space-y-5">
                <a
                  href={`mailto:${config.params.footer_email}`}
                  className="flex items-start gap-4 group"
                >
                  <span className="size-12 rounded-xl bg-[var(--hp-accent)] text-[var(--hp-accent-on)] inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <FaEnvelope className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="text-xs uppercase tracking-[0.06em] text-[var(--hp-band-muted)] block">
                      Project Inquiry
                    </span>
                    <span className="text-lg font-bold text-[var(--hp-band-ink)] group-hover:text-[var(--hp-accent-text)] hp-link-ease">
                      {config.params.footer_email}
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:${config.params.footer_phone.replace(/\s+/g, "")}`}
                  className="flex items-start gap-4 group"
                >
                  <span className="size-12 rounded-xl bg-[var(--hp-accent)] text-[var(--hp-accent-on)] inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <FaPhone className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="text-xs uppercase tracking-[0.06em] text-[var(--hp-band-muted)] block">
                      Phone
                    </span>
                    <span className="text-lg font-bold text-[var(--hp-band-ink)] group-hover:text-[var(--hp-accent-text)] hp-link-ease">
                      {config.params.footer_phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <span className="size-12 rounded-xl bg-[var(--hp-accent)] text-[var(--hp-accent-on)] inline-flex items-center justify-center shrink-0">
                    <FaLocationDot className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="text-xs uppercase tracking-[0.06em] text-[var(--hp-band-muted)] block">
                      Office
                    </span>
                    <span className="text-base font-medium text-[var(--hp-band-ink)]">
                      {config.params.office_address}
                    </span>
                    <span className="block text-xs text-[var(--hp-band-muted)] mt-0.5">
                      {config.params.working_hours}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div data-reveal className="lg:col-span-7 hp-card p-7 sm:p-10 lg:p-12">
              <h3 className="text-2xl sm:text-3xl font-bold text-[var(--hp-ink)] mb-8">
                Let&apos;s start{" "}
                <span className="hp-two-tone-muted">the conversation</span>
              </h3>
              <Suspense
                fallback={
                  <div className="py-12 text-center text-[var(--hp-muted)] text-sm">
                    Loading inquiry form…
                  </div>
                }
              >
                <ContactForm
                  directEmail={config.params.footer_email}
                  variant="dark"
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
