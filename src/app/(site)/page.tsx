import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import DynamicIcon from "@/components/helpers/DynamicIcon";
import ProjectCardView from "@/components/portfolio/ProjectCardView";
import CallToAction from "@/components/site/CallToAction";
import ContactForm from "@/components/site/ContactForm";
import FaqSection from "@/components/site/FaqSection";
import HaptoPricingSplit from "@/components/site/HaptoPricingSplit";
import SectionIndex from "@/components/site/SectionIndex";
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

  const selectedWork = allProjects.slice(0, 4);
  const brandNames = brandsData.names ?? [];
  const marqueeRow = [...brandNames, ...brandNames];
  const approachCards = approachData.items.slice(0, 4);
  const founderInitials = storyData.ceo.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <>
      {/* ── HERO (Dark #1B1717 Hapto Signature Split Display) ──────────── */}
      <section className="hp-dark-band min-h-[88svh] flex flex-col justify-between pt-32 pb-10 lg:pt-40 lg:pb-12 relative overflow-hidden">
        <img
          src="/images/hapto-hero-bg.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-[#1B1717]/88 via-[#1B1717]/68 to-[#1B1717]/55"
        />
        <div className="container my-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-9">
              <h1 className="font-secondary font-bold text-[#E2E2E2] text-[64px] sm:text-[108px] lg:text-[148px] xl:text-[184px] leading-[0.88] tracking-[-0.045em]">
                <span className="inline-flex items-start">
                  Levithon
                  <span
                    className="inline-flex items-center justify-center size-7 sm:size-10 rounded-full border-2 border-[#FACC15] text-[#FACC15] text-xs sm:text-base font-bold ml-2 mt-2 sm:mt-4"
                    aria-hidden="true"
                  >
                    ®
                  </span>
                </span>
                <span className="block text-[#919191]">labs</span>
              </h1>
            </div>

            <div className="lg:col-span-3 lg:pb-3 space-y-6">
              <p className="text-[#B5B5B5] text-base leading-relaxed">
                {homepageData.banner.content}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn btn-primary">
                  Start a project <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hero Strip */}
        <div className="container pt-14 mt-auto relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/12">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-[#919191]">
              <span>© {config.params.established} — Levithon Labs</span>
              <span className="text-[#F12602] font-bold tracking-tighter" aria-hidden="true">
                ///
              </span>
              <span className="hidden sm:inline">Janakpurdham, Nepal</span>
            </div>

            {/* Real Company Credentials Pill (no fake Google reviews) */}
            <div className="inline-flex flex-wrap items-center gap-4 px-5 py-2.5 rounded-full bg-white/6 border border-white/12 backdrop-blur-sm">
              {homepageData.single_testimonial.stats.map((stat, idx) => (
                <div key={stat.label} className="flex items-center gap-2 text-xs">
                  {idx > 0 && <span className="text-white/20">·</span>}
                  <span className="font-secondary font-bold text-sm text-white">
                    {stat.value}
                  </span>
                  <span className="text-[#919191]">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ( + 01 ) OUR STORY (Light #F4F4F4) ─────────────────────────── */}
      <section className="section hp-light-band">
        <div className="container">
          <SectionIndex label="Our Story" index="01" />

          <div className="grid lg:grid-cols-12 gap-8 items-start mb-12">
            {/* Compact White Founder Card */}
            <div className="lg:col-span-3 hp-card p-5 max-w-xs">
              <div className="flex items-center gap-4">
                <div className="size-16 rounded-xl bg-[#1B1717] text-white font-secondary font-bold text-xl flex items-center justify-center shrink-0">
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

            {/* Large Two-Tone Statement */}
            <div className="lg:col-span-9 space-y-7">
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.14] tracking-[-0.025em]">
                We bring together software engineering, AI research and creative
                production{" "}
                <span className="hp-two-tone-muted">
                  to build meaningful digital products and lasting brand
                  experiences for growing businesses.
                </span>
              </h2>
              <Link href="/about" className="btn btn-outline">
                About us <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          {/* 3-Column Bento Row */}
          <div className="grid lg:grid-cols-12 gap-5">
            {/* KPI Card */}
            <div className="lg:col-span-3 hp-card p-8 flex flex-col justify-between min-h-60">
              <p className="text-xs uppercase tracking-[0.06em] text-[var(--hp-eyebrow)]">
                Projects Completed
              </p>
              <div className="font-secondary font-bold text-6xl lg:text-7xl text-[var(--hp-ink)] tracking-tight leading-none mt-8">
                14<span className="text-[#F12602]">+</span>
              </div>
              <p className="text-xs text-[var(--hp-muted)] mt-4">
                Across Nepal &amp; Australia
              </p>
            </div>

            {/* Highlight Research Card (replaces fake quote) */}
            <div className="lg:col-span-5 hp-card p-8 flex flex-col justify-between min-h-60">
              <span className="font-secondary font-bold text-5xl text-[#F12602] leading-none" aria-hidden="true">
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
                  className="text-xs font-semibold text-[#F12602] hover:underline shrink-0"
                >
                  Read summary ↗
                </Link>
              </div>
            </div>

            {/* Brand Recognition Marquee Card */}
            <div className="lg:col-span-4 hp-card p-8 flex flex-col justify-between min-h-60 overflow-hidden">
              <p className="text-xs uppercase tracking-[0.06em] text-[var(--hp-eyebrow)] mb-6">
                Clients &amp; Collaborators
              </p>
              <div className="space-y-3 overflow-hidden -mx-8">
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
                <div className="flex flex-wrap gap-2 px-8">
                  {brandNames.slice(0, 3).map((name) => (
                    <span
                      key={`r2-${name}`}
                      className="px-3 py-1 rounded-full bg-[var(--hp-soft)] text-[11px] font-medium text-[var(--hp-body)]"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ( + 02 ) WORK SHOWCASE (Light #F4F4F4) ─────────────────────── */}
      <section className="section hp-light-band pt-8">
        <div className="container">
          <SectionIndex label="Work Showcase" index="02" />

          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.08]">
              Selected work{" "}
              <sup className="text-lg sm:text-2xl text-[#919191] font-medium ml-1">
                ({String(allProjects.length).padStart(2, "0")})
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
              />
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <Link href="/portfolio" className="btn btn-outline">
              View all projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── ( + 03 ) DIGITAL SERVICES (Dark Textured #171414) ──────────── */}
      {homepageData.value_props.enable && (
        <section className="section hp-grain-band">
          <div className="container">
            <SectionIndex label="Digital Services" index="03" dark />

            <div className="text-center max-w-3xl mx-auto mb-14">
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
                  className="hp-dark-card p-8 sm:p-10 flex flex-col justify-between min-h-80 group hover:border-[#F12602]/60 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-8">
                      <span className="text-[#F12602] font-bold text-sm">
                        //
                      </span>
                      <span className="text-[#919191] tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                      {service.title}
                    </h3>

                    <ul className="space-y-3 mb-8">
                      {(service.list ?? []).map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-sm sm:text-[15px] text-[#C9C9C9]"
                        >
                          <span className="text-[#F12602] text-xs" aria-hidden="true">
                            ⚡
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-5 border-t border-white/10">
                    {/* Minimal geometric dot/line motif */}
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="size-2 rounded-full bg-[#F12602]" />
                      <span className="w-8 h-[2px] bg-white/20" />
                      <span className="size-1.5 rounded-full bg-white/30" />
                    </div>
                    <Link
                      href={SERVICE_PATHS[idx] ?? "/services"}
                      className="text-xs font-semibold uppercase tracking-wider text-white group-hover:text-[#F12602] transition-colors"
                    >
                      Explore ↗
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── ( + 04 ) STANDARDS & RESEARCH (Light #F4F4F4) ──────────────── */}
      {principlesData.enable && (
        <section className="section hp-light-band">
          <div className="container">
            <SectionIndex label="Standards & Research" index="04" />

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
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
                  <div className="font-secondary font-bold text-2xl text-[#F12602]">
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
              <div className="hp-card p-8 flex flex-col justify-between">
                <div className="flex -space-x-2">
                  {["KT", "CT", "RS", "ST"].map((init) => (
                    <span
                      key={init}
                      className="size-9 rounded-full bg-[#1B1717] text-white border-2 border-white text-[11px] font-bold inline-flex items-center justify-center"
                    >
                      {init}
                    </span>
                  ))}
                  <span className="size-9 rounded-full bg-[#F12602] text-white border-2 border-white text-xs font-bold inline-flex items-center justify-center">
                    8
                  </span>
                </div>
                <div className="mt-10">
                  <p className="text-xs uppercase tracking-[0.06em] text-[var(--hp-eyebrow)] mb-2">
                    Reaching Across
                  </p>
                  <div className="font-secondary font-bold text-5xl text-[var(--hp-ink)]">
                    5<span className="text-[#F12602]">+</span>
                  </div>
                  <p className="text-xs text-[var(--hp-body)] mt-1">
                    Cities served in Nepal &amp; abroad
                  </p>
                </div>
              </div>

              {principlesData.testimonials.slice(0, 3).map((item) => (
                <div
                  key={item.name}
                  className="hp-card p-7 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-secondary font-bold text-4xl text-[#F12602] leading-none block mb-4">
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
                        className="text-xs font-semibold text-[#F12602] hover:underline shrink-0"
                      >
                        Read ↗
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── ( + 05 ) PRICING (Light #F4F4F4) ───────────────────────────── */}
      <section className="section hp-light-band pt-4">
        <div className="container">
          <SectionIndex label="Pricing" index="05" />

          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-4xl sm:text-5xl lg:text-[60px] font-bold leading-[1.08] tracking-[-0.03em]">
              Scalable plans for{" "}
              <span className="hp-two-tone-muted">growing brands</span>
            </h2>
          </div>

          <HaptoPricingSplit data={pricingData} />
        </div>
      </section>

      {/* ── ( + 06 ) OUR APPROACH (Dark #1B1717 w/ 4 White Floating Cards) ─ */}
      <section className="section hp-dark-band relative overflow-hidden">
        <img
          src="/images/hapto-approach-bg.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#1B1717]/72"
        />
        <div className="container relative z-10">
          <SectionIndex label="Our Approach" index="06" dark />

          <div className="text-center max-w-3xl mx-auto mb-14">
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
                className="bg-white rounded-2xl p-7 flex flex-col justify-between min-h-60"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="size-11 rounded-xl bg-[#F12602]/10 text-[#F12602] inline-flex items-center justify-center">
                    <DynamicIcon
                      icon={APPROACH_ICONS[idx] ?? "FaCode"}
                      className="size-5"
                    />
                  </span>
                  <span className="text-xs font-semibold text-[#919191] tabular-nums">
                    {step.number}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1B1717] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#505050] leading-relaxed">
                    {step.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ( + 07 ) FAQ (Light #F4F4F4) ───────────────────────────────── */}
      <FaqSection showIndex />

      {/* ── ( + 08 ) GET IN TOUCH (Dark #1B1717 / #1D1D1D Split) ───────── */}
      <section className="section hp-dark-band" id="get-in-touch">
        <div className="container">
          <SectionIndex label="Get In Touch" index="08" dark />

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold leading-[1.08] text-[#E2E2E2] mb-4">
                  Have an idea?{" "}
                  <span className="hp-two-tone-muted">Let&apos;s build it.</span>
                </h2>
                <p className="text-[#919191] text-base leading-relaxed">
                  Share your goals for a new website, software platform, AI
                  solution or creative project.
                </p>
              </div>

              <div className="space-y-5">
                <a
                  href={`mailto:${config.params.footer_email}`}
                  className="flex items-start gap-4 group"
                >
                  <span className="size-12 rounded-xl bg-[#F12602] text-white inline-flex items-center justify-center shrink-0 font-bold">
                    ✉
                  </span>
                  <div>
                    <span className="text-xs uppercase tracking-[0.06em] text-[#919191] block">
                      Project Inquiry
                    </span>
                    <span className="text-lg font-bold text-white group-hover:text-[#F12602] transition-colors">
                      {config.params.footer_email}
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:${config.params.footer_phone.replace(/\s+/g, "")}`}
                  className="flex items-start gap-4 group"
                >
                  <span className="size-12 rounded-xl bg-[#F12602] text-white inline-flex items-center justify-center shrink-0 font-bold">
                    ☎
                  </span>
                  <div>
                    <span className="text-xs uppercase tracking-[0.06em] text-[#919191] block">
                      Phone
                    </span>
                    <span className="text-lg font-bold text-white group-hover:text-[#F12602] transition-colors">
                      {config.params.footer_phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <span className="size-12 rounded-xl bg-[#1D1D1D] border border-white/15 text-[#F12602] inline-flex items-center justify-center shrink-0 font-bold">
                    ◎
                  </span>
                  <div>
                    <span className="text-xs uppercase tracking-[0.06em] text-[#919191] block">
                      Office
                    </span>
                    <span className="text-base font-medium text-[#E2E2E2]">
                      {config.params.office_address}
                    </span>
                    <span className="block text-xs text-[#919191] mt-0.5">
                      {config.params.working_hours}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#1D1D1D] border border-white/10 rounded-2xl p-7 sm:p-10 lg:p-12">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#E2E2E2] mb-8">
                Let&apos;s start{" "}
                <span className="hp-two-tone-muted">the conversation</span>
              </h3>
              <Suspense
                fallback={
                  <div className="py-12 text-center text-[#919191] text-sm">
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
