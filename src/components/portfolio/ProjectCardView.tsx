"use client";

import React from "react";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { sanitizeUrl } from "@/lib/utils";
import type { Project } from "@/types";

export interface ProjectCardViewProps {
  project: Project;
  href?: string;
  previewMode?: boolean;
  index?: number;
  featuredWide?: boolean;
}

export default function ProjectCardView({
  project,
  href,
  previewMode = false,
  index,
  featuredWide = false,
}: ProjectCardViewProps) {
  const linkHref = href ?? `/portfolio/${project.slug}`;
  const safeCover = sanitizeUrl(project.cover_image);
  const safeLogo = sanitizeUrl(project.client_logo);
  const displayTags = (project.tags ?? []).slice(0, 2);
  const numLabel =
    index !== undefined ? String(index + 1).padStart(2, "0") : null;

  const handleLinkClick = (e: React.MouseEvent) => {
    if (previewMode) e.preventDefault();
  };

  return (
    <article
      data-reveal
      className={`group flex flex-col gap-3 ${featuredWide ? "md:col-span-2" : ""}`}
    >
      {/* Clean Editorial Visual Card — Hover Scrim + Reveal (Hapto signature) */}
      <a
        href={linkHref}
        onClick={handleLinkClick}
        className={`block relative rounded-2xl overflow-hidden bg-[var(--hp-peach)] border ${
          featuredWide ? "border-[var(--hp-input-border)]/70 aspect-[16/9] md:aspect-[21/9]" : "border-[var(--hp-border)] aspect-[16/10]"
        }`}
      >
        {safeCover ? (
          <>
            <img
              src={safeCover}
              alt={project.title || "Project cover"}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              loading="lazy"
              decoding="async"
            />
            {/* Hover scrim fades in smoothly revealing project label & action pill */}
            <div className="absolute inset-0 bg-[#1F1915]/0 group-hover:bg-[#1F1915]/48 transition-colors duration-400 flex items-center justify-center p-8">
              <div className="opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 flex flex-col items-center gap-3 text-center">
                {safeLogo ? (
                  <img
                    src={safeLogo}
                    alt={project.client_name || project.title}
                    className="max-h-12 max-w-52 object-contain"
                  />
                ) : (
                  <span className="font-secondary font-bold text-2xl sm:text-3xl text-white tracking-tight">
                    {project.client_name || project.title}
                  </span>
                )}
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--hp-accent)] text-[var(--hp-accent-on)] text-xs font-semibold">
                  View Case Study
                  <FaArrowUpRightFromSquare className="size-2.5" aria-hidden="true" />
                </span>
              </div>
            </div>
            {/* Corner index chip */}
            {numLabel && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-[#1F1915] text-[11px] font-semibold tabular-nums backdrop-blur-sm border border-[#F3DCC8]">
                / {numLabel}
              </span>
            )}
          </>
        ) : (
          <div className="absolute inset-0 ll-monogram-panel p-8 sm:p-10 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.06em]">
              <span className="text-[var(--hp-muted)]">{project.category}</span>
              <span className="text-[var(--hp-accent-text)] font-bold tabular-nums">
                {numLabel ? `/ ${numLabel}` : project.featured ? "Featured" : "↗"}
              </span>
            </div>
            <div className="my-auto py-6">
              <h3 className="font-secondary font-bold text-3xl sm:text-4xl text-[var(--hp-ink)] leading-[1.08] tracking-[-0.03em] group-hover:text-[var(--hp-accent-text)] transition-colors">
                {project.title}
              </h3>
              {(project.client_name || project.location) && (
                <p className="text-sm text-[var(--hp-muted)] mt-3">
                  {[project.client_name, project.location]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              )}
            </div>
            <div className="flex items-center justify-between text-xs text-[var(--hp-muted)] pt-4 border-t border-[var(--hp-border)]">
              <span className="line-clamp-1 pr-4">
                {project.project_type || project.industry || "Case Study"}
              </span>
              <span className="text-[var(--hp-ink)] group-hover:text-[var(--hp-accent-text)] transition-colors shrink-0 font-semibold">
                View ↗
              </span>
            </div>
          </div>
        )}
      </a>

      {/* Detached Pure White Meta Bar Underneath */}
      <div className="hp-card px-6 py-4 flex flex-wrap items-center justify-between gap-3 transition-colors group-hover:border-[var(--hp-accent)]">
        <a
          href={linkHref}
          onClick={handleLinkClick}
          className="font-secondary font-bold text-lg sm:text-xl text-[var(--hp-ink)] group-hover:text-[var(--hp-accent-text)] hp-link-ease"
        >
          {project.title || "Untitled Project"}
        </a>

        <div className="flex flex-wrap items-center gap-2">
          {displayTags.length > 0 ? (
            displayTags.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1 rounded-full border border-[var(--hp-border)] bg-[var(--hp-soft)]/50 text-xs font-medium text-[var(--hp-eyebrow)] capitalize"
              >
                {tag}
              </span>
            ))
          ) : (
            <span className="px-3.5 py-1 rounded-full border border-[var(--hp-border)] text-xs font-medium text-[var(--hp-eyebrow)]">
              {project.category}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
