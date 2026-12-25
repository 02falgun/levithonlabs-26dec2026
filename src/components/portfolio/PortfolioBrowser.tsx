"use client";

import React, { useMemo, useState } from "react";
import type { Project } from "@/types";
import ProjectCardView from "./ProjectCardView";

interface PortfolioBrowserProps {
  projects: Project[];
  errorMessage?: string | null;
}

const DEFAULT_CATEGORIES = [
  "All",
  "Software Development",
  "Artificial Intelligence & Research",
  "Multimedia Production",
  "Digital Marketing & Strategy",
];

function matchesCategory(projectCategory: string, selected: string): boolean {
  if (selected === "All") return true;
  const pCat = projectCategory.toLowerCase();
  const sCat = selected.toLowerCase();
  if (pCat === sCat) return true;
  if (sCat.startsWith("software") && pCat.includes("software")) return true;
  if (sCat.startsWith("artificial") && (pCat.includes("ai") || pCat.includes("artificial") || pCat.includes("research"))) return true;
  if (sCat.startsWith("multimedia") && (pCat.includes("multimedia") || pCat.includes("creative"))) return true;
  if (sCat.startsWith("digital") && (pCat.includes("marketing") || pCat.includes("strategy"))) return true;
  return false;
}

const SHORT_LABELS: Record<string, string> = {
  All: "All Projects",
  "Software Development": "Software",
  "Artificial Intelligence & Research": "Artificial Intelligence",
  "Multimedia Production": "Multimedia",
  "Digital Marketing & Strategy": "Digital Strategy",
};

export default function PortfolioBrowser({
  projects,
  errorMessage,
}: PortfolioBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const extras = new Set<string>();
    projects.forEach((p) => {
      if (
        p.category &&
        !DEFAULT_CATEGORIES.some((def) => matchesCategory(p.category, def))
      ) {
        extras.add(p.category);
      }
    });
    return [...DEFAULT_CATEGORIES, ...Array.from(extras)];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (!matchesCategory(project.category, selectedCategory)) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.client_name ?? "",
        project.industry ?? "",
        project.category,
        project.project_type ?? "",
        project.short_description,
        project.location ?? "",
        ...(project.tags ?? []),
        ...(project.technologies ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, selectedCategory, query]);

  if (errorMessage) {
    return (
      <div className="rounded-3xl bg-light border border-border p-10 text-center">
        <h3 className="text-h5 text-white mb-3">Portfolio Temporarily Unavailable</h3>
        <p className="text-text-dark max-w-xl mx-auto">{errorMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-primary text-white shadow-[0_0_20px_rgba(255,160,87,0.35)]"
                    : "bg-white/5 border border-border text-text hover:text-white hover:border-primary/40"
                }`}
              >
                {SHORT_LABELS[category] ?? category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search portfolio projects"
            className="w-full rounded-full bg-white/5 border border-border px-5 py-2.5 text-sm text-white placeholder:text-text-dark focus:border-primary focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="grid gap-7 lg:gap-12">
          {filtered.map((project) => (
            <ProjectCardView
              key={project.id || project.slug}
              project={project}
              href={`/portfolio/${project.slug}`}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-light border border-border p-12 text-center">
          <h3 className="text-h5 text-white mb-2">No matching projects</h3>
          <p className="text-text-dark mb-6">
            {projects.length === 0
              ? "Published projects will appear here shortly."
              : "Try another category or search term."}
          </p>
          {(selectedCategory !== "All" || query) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="btn btn-outline btn-sm"
            >
              Reset Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
