import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectCardView from "@/components/portfolio/ProjectCardView";
import ProjectDetailContent from "@/components/portfolio/ProjectDetailContent";
import CallToAction from "@/components/site/CallToAction";
import { getPublishedProjectBySlug, getPublishedProjects } from "@/lib/projects";

export default async function ProjectDetailView({ slug }: { slug: string }) {
  const { data: project, error } = await getPublishedProjectBySlug(slug);

  if (!project && !error) {
    notFound();
  }

  if (!project && error) {
    return (
      <section className="section-ph text-center">
        <div className="container max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">Unable to Load Project</h1>
          <p className="text-[var(--ll-body)] mb-8">{error}</p>
          <Link href="/portfolio" className="btn btn-primary">
            Explore Our Portfolio
          </Link>
        </div>
      </section>
    );
  }

  if (!project) return null;

  const { data: allProjects } = await getPublishedProjects();
  const relatedProjects = allProjects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  return (
    <>
      <ProjectDetailContent project={project} />

      {relatedProjects.length > 0 && (
        <section className="section ll-mist-band border-t border-[var(--ll-border)]">
          <div className="container">
            <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
              <div>
                <span className="ll-eyebrow mb-2">More Work</span>
                <h2 className="text-3xl font-bold">Related Projects</h2>
              </div>
              <Link href="/portfolio" className="btn btn-outline btn-sm">
                View All Projects →
              </Link>
            </div>
            <div className="grid md:grid-cols-2 gap-7">
              {relatedProjects.map((rel, idx) => (
                <ProjectCardView
                  key={rel.id || rel.slug}
                  project={rel}
                  href={`/portfolio/${rel.slug}`}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <CallToAction />
    </>
  );
}
