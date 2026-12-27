import { cache } from "react";
import { INITIAL_PROJECTS } from "@/data/seedProjects";
import type { Project } from "@/types";

export interface PortfolioResult<T> {
  data: T;
  error: string | null;
}

/**
 * Static portfolio helpers backed directly by src/data/seedProjects.ts.
 * No database or external backend is required.
 */
export const getPublishedProjects = cache(
  async (): Promise<PortfolioResult<Project[]>> => {
    const published = INITIAL_PROJECTS.filter(
      (p) => p.status === "published",
    ).sort((a, b) => a.display_order - b.display_order);

    return { data: published, error: null };
  },
);

export const getFeaturedProjects = cache(
  async (limit = 3): Promise<PortfolioResult<Project[]>> => {
    const { data } = await getPublishedProjects();
    const featured = data.filter((p) => p.featured);
    const selected =
      featured.length > 0 ? featured.slice(0, limit) : data.slice(0, limit);
    return { data: selected, error: null };
  },
);

export const getPublishedProjectBySlug = cache(
  async (slug: string): Promise<PortfolioResult<Project | null>> => {
    if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
      return { data: null, error: null };
    }

    const match =
      INITIAL_PROJECTS.find(
        (p) => p.slug === slug && p.status === "published",
      ) ?? null;

    return { data: match, error: null };
  },
);
