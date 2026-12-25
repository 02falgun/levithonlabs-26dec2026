import type { Metadata } from "next";
import ProjectDetailView from "@/components/site/ProjectDetailView";
import { getPublishedProjectBySlug, getPublishedProjects } from "@/lib/projects";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const { data: projects } = await getPublishedProjects();
  return projects.map((project) => ({ single: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ single: string }>;
}): Promise<Metadata> {
  const { single } = await params;
  const { data: project } = await getPublishedProjectBySlug(single);
  if (!project) {
    return { title: "Project Not Found", robots: { index: false, follow: false } };
  }
  return {
    title: project.seo_title || `${project.title} | Portfolio`,
    description: project.seo_description || project.short_description,
  };
}

export default async function CaseStudyDetailAliasPage({
  params,
}: {
  params: Promise<{ single: string }>;
}) {
  const { single } = await params;
  return <ProjectDetailView slug={single} />;
}
