import PortfolioBrowser from "@/components/portfolio/PortfolioBrowser";
import CallToAction from "@/components/site/CallToAction";
import TestimonialSection from "@/components/site/TestimonialSection";
import { getPublishedProjects } from "@/lib/projects";

export default async function PortfolioView() {
  const { data: projects, error } = await getPublishedProjects();

  return (
    <>
      <section className="section-ph pb-20 relative overflow-hidden">
        <div className="container relative">
          <div className="absolute top-0 left-0 w-full pointer-events-none">
            <div className="h-100 w-full overflow-hidden -translate-y-10">
              <canvas className="heroSporeCanvas w-full" />
            </div>
          </div>
          <div className="row justify-center">
            <div className="mb-10 text-center relative">
              <h1 className="mb-6 lg:col-9 mx-auto text-h3 lg:text-h1 hasHighlight">
                Selected Work & <strong>Research</strong>
              </h1>
              <p className="mb-6 lg:col-6 mx-auto text-lg text-text">
                Digital products, multi-brand platforms and applied AI research
                built with businesses and organizations in Nepal and Australia.
              </p>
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

      <section className="section relative">
        <div className="container">
          <PortfolioBrowser projects={projects} errorMessage={error} />
        </div>
      </section>

      <TestimonialSection />
      <CallToAction />
    </>
  );
}
