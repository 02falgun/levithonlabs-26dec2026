import type { MetadataRoute } from "next";
import config from "@/config/config.json";
import { getPublishedProjects } from "@/lib/projects";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = config.site.base_url.replace(/\/$/, "");
  const staticRoutes = [
    "",
    "/services",
    "/services/software",
    "/services/ai",
    "/services/multimedia",
    "/services/strategy",
    "/features",
    "/portfolio",
    "/case-study",
    "/about",
    "/pricing",
    "/integrations",
    "/blog",
    "/careers",
    "/contact",
    "/privacy-policy",
    "/term-and-condition",
  ];

  const { data: projects } = await getPublishedProjects();

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      changeFrequency:
        route === "" || route === "/portfolio"
          ? ("weekly" as const)
          : ("monthly" as const),
      priority:
        route === ""
          ? 1
          : route === "/services" || route === "/portfolio"
            ? 0.9
            : 0.7,
    })),
    ...projects.map((project) => ({
      url: `${baseUrl}/portfolio/${project.slug}`,
      lastModified: project.updated_at ? new Date(project.updated_at) : undefined,
      changeFrequency: "monthly" as const,
      priority: project.featured ? 0.85 : 0.75,
    })),
  ];
}
