import type { Metadata } from "next";
import ProjectDetailView from "@/components/site/ProjectDetailView";
import config from "@/config/config.json";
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
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  const baseUrl = config.site.base_url.replace(/\/$/, "");
  const canonical = `${baseUrl}/portfolio/${project.slug}`;
  const image = project.og_image || project.cover_image || config.metadata.meta_image;

  return {
    title: project.seo_title || `${project.title} | Portfolio`,
    description: project.seo_description || project.short_description,
    alternates: { canonical },
    openGraph: {
      title: project.seo_title || project.title,
      description: project.seo_description || project.short_description,
      url: canonical,
      images: [{ url: image }],
    },
  };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ single: string }>;
}) {
  const { single } = await params;
  return <ProjectDetailView slug={single} />;
}
