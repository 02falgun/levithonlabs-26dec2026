import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DynamicIcon from "@/components/helpers/DynamicIcon";
import CallToAction from "@/components/site/CallToAction";
import FaqSection from "@/components/site/FaqSection";
import PageHeader from "@/components/site/PageHeader";

interface ServiceDetail {
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  icon: string;
  offerings: string[];
  serviceKey: string;
}

const SERVICES: ServiceDetail[] = [
  {
    slug: "software",
    badge: "Service Pillar 01",
    title: "Software & Application Development",
    subtitle:
      "Dependable websites, custom web platforms, mobile apps, backend APIs and software audits engineered for real business workflows.",
    icon: "FaCode",
    serviceKey: "Software & App Development",
    offerings: [
      "Business and corporate websites",
      "Custom web platforms",
      "iOS and Android applications",
      "Backend development and APIs",
      "SaaS development",
      "Database architecture",
      "Cloud infrastructure",
      "DevOps",
      "Design systems",
      "Existing software improvement and audits",
    ],
  },
  {
    slug: "ai",
    badge: "Service Pillar 02",
    title: "Artificial Intelligence & Research",
    subtitle:
      "Applied artificial intelligence systems and research-driven automation — from LLM workflows and RAG to computer vision and OCR.",
    icon: "FaBrain",
    serviceKey: "AI Research & Technology",
    offerings: [
      "Large language model applications",
      "AI agents and copilots",
      "Retrieval-augmented generation",
      "Intelligent document search",
      "Computer vision",
      "OCR and document processing",
      "Speech and language technologies",
      "Model evaluation and fine-tuning",
      "MLOps",
      "Business process automation",
    ],
  },
  {
    slug: "multimedia",
    badge: "Service Pillar 03",
    title: "Multimedia & Creative Production",
    subtitle:
      "Visual storytelling crafted alongside engineering — brand films, commercial video, photography, motion graphics and identity design.",
    icon: "FaPalette",
    serviceKey: "Multimedia Production",
    offerings: [
      "Brand films",
      "Commercial videos",
      "Product photography",
      "Lifestyle photography",
      "Motion design",
      "3D visualization",
      "Brand identity",
      "Graphic design",
      "Editorial design",
    ],
  },
  {
    slug: "strategy",
    badge: "Service Pillar 04",
    title: "Digital Marketing & Strategy",
    subtitle:
      "Clear positioning, search visibility, content engines, performance campaigns and analytics built around measurable business goals.",
    icon: "FaChartLine",
    serviceKey: "Digital Marketing & Strategy",
    offerings: [
      "Search engine optimization",
      "Generative search optimization",
      "Brand positioning",
      "Content development",
      "Performance marketing",
      "Social media campaigns",
      "CRM and lifecycle automation",
      "Conversion tracking",
      "Analytics and reporting",
    ],
  },
];

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.subtitle,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHeader title={service.title} subtitle={service.subtitle} />

      <section className="section pt-0">
        <div className="container">
          <div className="rounded-3xl bg-light border border-border p-8 lg:p-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-8 border-b border-border">
              <div className="flex items-center gap-4">
                <div className="size-14 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
                  <DynamicIcon icon={service.icon} className="size-6 text-primary" />
                </div>
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-primary">
                    {service.badge}
                  </span>
                  <h2 className="text-h4 font-bold text-white">Core Offerings</h2>
                </div>
              </div>
              <Link
                href={`/contact?service=${encodeURIComponent(service.serviceKey)}`}
                className="btn btn-primary shrink-0"
              >
                Discuss This Service
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.offerings.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 p-5 rounded-2xl bg-body/70 border border-border/70"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M2.917 7L5.25 9.333l5.833-5.833"
                        stroke="var(--color-primary)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="text-white font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <h3 className="text-h4 text-white font-bold mb-6">
              Explore Other Disciplines
            </h3>
            <div className="grid md:grid-cols-3 gap-5">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="group rounded-2xl bg-light border border-border p-7 hover:border-primary/50 transition-colors"
                >
                  <div className="size-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center mb-4">
                    <DynamicIcon icon={other.icon} className="size-4 text-primary" />
                  </div>
                  <h4 className="text-h6 text-white font-bold group-hover:text-primary transition-colors mb-2">
                    {other.title}
                  </h4>
                  <p className="text-sm text-text-dark">{other.subtitle}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/services" className="btn btn-outline">
              ← All Services
            </Link>
          </div>
        </div>
      </section>

      <FaqSection />
      <CallToAction />
    </>
  );
}
