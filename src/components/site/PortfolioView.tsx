import PortfolioBrowser from "@/components/portfolio/PortfolioBrowser";
import CallToAction from "@/components/site/CallToAction";
import PageHeader from "@/components/site/PageHeader";
import TestimonialSection from "@/components/site/TestimonialSection";
import { getPublishedProjects } from "@/lib/projects";

export default async function PortfolioView() {
  const { data: projects, error } = await getPublishedProjects();

  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Selected Work & <strong>Research</strong>"
        subtitle="Digital products, multi-brand platforms and applied AI research built with businesses and organizations in Nepal and Australia."
      />

      <section className="section">
        <div className="container">
          <PortfolioBrowser projects={projects} errorMessage={error} />
        </div>
      </section>

      <TestimonialSection />
      <CallToAction />
    </>
  );
}
