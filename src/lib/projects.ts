import { cache } from "react";
import { INITIAL_PROJECTS } from "@/data/seedProjects";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import type { Project, ProjectMetric, ProjectTestimonial } from "@/types";

export interface PortfolioResult<T> {
  data: T;
  source: "supabase" | "seed-fallback";
  error: string | null;
}

function normalizeStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean);
}

function normalizeMetrics(val: unknown): ProjectMetric[] {
  if (!Array.isArray(val)) return [];
  return val
    .filter(
      (item): item is Record<string, unknown> =>
        Boolean(item) && typeof item === "object",
    )
    .map((item) => ({
      value: typeof item.value === "string" ? item.value.trim() : "",
      label: typeof item.label === "string" ? item.label.trim() : "",
    }))
    .filter((m) => m.value && m.label);
}

function normalizeTestimonial(val: unknown): ProjectTestimonial | null {
  if (!val || typeof val !== "object") return null;
  const obj = val as Record<string, unknown>;
  const quote = typeof obj.quote === "string" ? obj.quote.trim() : "";
  if (!quote) return null;
  return {
    quote,
    author: typeof obj.author === "string" ? obj.author.trim() : undefined,
    role: typeof obj.role === "string" ? obj.role.trim() : undefined,
    company: typeof obj.company === "string" ? obj.company.trim() : undefined,
  };
}

export function normalizeProjectRow(row: Record<string, unknown>): Project {
  return {
    id: String(row.id ?? ""),
    slug: String(row.slug ?? ""),
    title: String(row.title ?? ""),
    client_name: typeof row.client_name === "string" ? row.client_name : null,
    industry: typeof row.industry === "string" ? row.industry : null,
    category: String(row.category ?? "Software Development"),
    project_type: typeof row.project_type === "string" ? row.project_type : null,
    short_description: String(row.short_description ?? ""),
    description: typeof row.description === "string" ? row.description : null,
    overview: typeof row.overview === "string" ? row.overview : null,
    challenge: typeof row.challenge === "string" ? row.challenge : null,
    solution: typeof row.solution === "string" ? row.solution : null,
    features: normalizeStringArray(row.features),
    technologies: normalizeStringArray(row.technologies),
    tags: normalizeStringArray(row.tags),
    location: typeof row.location === "string" ? row.location : null,
    completion_date:
      typeof row.completion_date === "string" ? row.completion_date : null,
    live_url: typeof row.live_url === "string" ? row.live_url : null,
    github_url: typeof row.github_url === "string" ? row.github_url : null,
    publication_url:
      typeof row.publication_url === "string" ? row.publication_url : null,
    cover_image: typeof row.cover_image === "string" ? row.cover_image : null,
    client_logo: typeof row.client_logo === "string" ? row.client_logo : null,
    gallery: normalizeStringArray(row.gallery),
    video_url: typeof row.video_url === "string" ? row.video_url : null,
    results: normalizeMetrics(row.results),
    testimonial: normalizeTestimonial(row.testimonial),
    featured: Boolean(row.featured),
    display_order:
      typeof row.display_order === "number" && Number.isFinite(row.display_order)
        ? row.display_order
        : 0,
    status: row.status === "published" ? "published" : "draft",
    seo_title: typeof row.seo_title === "string" ? row.seo_title : null,
    seo_description:
      typeof row.seo_description === "string" ? row.seo_description : null,
    og_image: typeof row.og_image === "string" ? row.og_image : null,
    created_at: String(row.created_at ?? new Date().toISOString()),
    updated_at: String(row.updated_at ?? new Date().toISOString()),
    published_at:
      typeof row.published_at === "string" ? row.published_at : null,
  };
}

/**
 * Memoized per-request via React cache() and backed by Next.js ISR (60s)
 * so concurrent visitors share cached responses instead of hitting Supabase 1,000x.
 */
export const getPublishedProjects = cache(
  async (): Promise<PortfolioResult<Project[]>> => {
    if (!isSupabaseConfigured) {
      return {
        data: INITIAL_PROJECTS.filter((p) => p.status === "published").sort(
          (a, b) => a.display_order - b.display_order,
        ),
        source: "seed-fallback",
        error: null,
      };
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      return {
        data: [],
        source: "supabase",
        error: "Supabase client unavailable.",
      };
    }

    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("status", "published")
        .order("display_order", { ascending: true })
        .order("published_at", { ascending: false });

      if (error) {
        console.error("Error fetching published projects:", error.message);
        return {
          data: [],
          source: "supabase",
          error: "Unable to load portfolio projects right now.",
        };
      }

      return {
        data: (data ?? []).map((row) =>
          normalizeProjectRow(row as Record<string, unknown>),
        ),
        source: "supabase",
        error: null,
      };
    } catch (err) {
      console.error("Unexpected error fetching published projects:", err);
      return {
        data: [],
        source: "supabase",
        error: "Unable to load portfolio projects right now.",
      };
    }
  },
);

export const getFeaturedProjects = cache(
  async (limit = 3): Promise<PortfolioResult<Project[]>> => {
    const result = await getPublishedProjects();
    const featured = result.data.filter((p) => p.featured);
    const selected =
      featured.length > 0
        ? featured.slice(0, limit)
        : result.data.slice(0, limit);
    return { ...result, data: selected };
  },
);

export const getPublishedProjectBySlug = cache(
  async (slug: string): Promise<PortfolioResult<Project | null>> => {
    if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
      return {
        data: null,
        source: isSupabaseConfigured ? "supabase" : "seed-fallback",
        error: null,
      };
    }

    if (!isSupabaseConfigured) {
      const match =
        INITIAL_PROJECTS.find(
          (p) => p.slug === slug && p.status === "published",
        ) ?? null;
      return { data: match, source: "seed-fallback", error: null };
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      return {
        data: null,
        source: "supabase",
        error: "Supabase client unavailable.",
      };
    }

    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();

      if (error) {
        console.error("Error fetching project by slug:", error.message);
        return {
          data: null,
          source: "supabase",
          error: "Unable to load this project right now.",
        };
      }

      return {
        data: data ? normalizeProjectRow(data as Record<string, unknown>) : null,
        source: "supabase",
        error: null,
      };
    } catch (err) {
      console.error("Unexpected error fetching project by slug:", err);
      return {
        data: null,
        source: "supabase",
        error: "Unable to load this project right now.",
      };
    }
  },
);
