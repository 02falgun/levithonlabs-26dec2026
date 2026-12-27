"use client";

import React from "react";
import { sanitizeUrl } from "@/lib/supabase";
import type { Project } from "@/types";

export interface ProjectCardViewProps {
  project: Project;
  href?: string;
  previewMode?: boolean;
}

function getCategoryPanelStyle(category: string): string {
  const n = category.toLowerCase();
  if (n.includes("ai") || n.includes("research") || n.includes("intelligence")) {
    return "ll-monogram-panel-ai";
  }
  if (n.includes("multimedia") || n.includes("creative")) {
    return "ll-monogram-panel-media";
  }
  return "ll-monogram-panel";
}

export default function ProjectCardView({
  project,
  href,
  previewMode = false,
}: ProjectCardViewProps) {
  const linkHref = href ?? `/portfolio/${project.slug}`;
  const safeCover = sanitizeUrl(project.cover_image);
  const safeLogo = sanitizeUrl(project.client_logo);
  const safeLive = sanitizeUrl(project.live_url);
  const safePub = sanitizeUrl(project.publication_url);
  const badgeText = project.project_type || project.category || "Project";
  const displayDesc = project.short_description || project.description || "";

  const handleLinkClick = (e: React.MouseEvent) => {
    if (previewMode) e.preventDefault();
  };

  return (
    <article className="ll-card ll-card-hover overflow-hidden grid lg:grid-cols-12">
      {/* Left Visual Panel */}
      <div className="lg:col-span-5 relative min-h-64 overflow-hidden">
        {safeCover ? (
          <>
            <img
              src={safeCover}
              alt={project.title || "Project cover"}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#091A28]/80 via-[#091A28]/20 to-transparent" />
            {(safeLogo || project.client_name) && (
              <div className="absolute bottom-5 left-5">
                {safeLogo ? (
                  <img
                    src={safeLogo}
                    alt={project.client_name || project.title}
                    className="h-8 max-w-44 object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="text-xs font-semibold text-white bg-[#0D2436]/80 backdrop-blur px-3 py-1.5 rounded-md">
                    {project.client_name}
                  </span>
                )}
              </div>
            )}
          </>
        ) : (
          <div
            className={`w-full h-full min-h-64 ${getCategoryPanelStyle(
              project.category,
            )} p-7 flex flex-col justify-between relative border-b lg:border-b-0 lg:border-r border-[var(--ll-border)]`}
          >
            <div className="h-[3px] w-full bg-[var(--ll-orange)] absolute top-0 left-0" />
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider ll-monogram-sub">
                {project.category || "Portfolio"}
              </span>
              {project.featured && (
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded ll-pill-active">
                  Featured
                </span>
              )}
            </div>
            <div>
              <h3 className="font-secondary font-bold text-2xl sm:text-3xl ll-monogram-ink leading-tight">
                {project.title || "Untitled Project"}
              </h3>
              {(project.client_name || project.location) && (
                <p className="text-xs ll-monogram-sub mt-2 font-medium">
                  {[project.client_name, project.location]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Right Content Panel */}
      <div className="lg:col-span-7 p-7 lg:p-9 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-md bg-[var(--ll-orange-soft)] text-[var(--ll-orange)] text-xs font-semibold">
              {badgeText}
            </span>
            {project.industry && (
              <span className="px-3 py-1 rounded-md bg-[var(--ll-mist)] border border-[var(--ll-border)] text-[var(--ll-body)] text-xs font-medium">
                {project.industry}
              </span>
            )}
          </div>

          <h3 className="text-2xl font-bold text-[var(--ll-ink)] mb-3 hover:text-[var(--ll-teal)] transition-colors">
            <a href={linkHref} onClick={handleLinkClick}>
              {project.title || "Untitled Project"}
            </a>
          </h3>

          {displayDesc && (
            <p className="text-[var(--ll-body)] text-[15px] leading-relaxed">
              {displayDesc}
            </p>
          )}

          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-5">
              {project.tags.slice(0, 5).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded bg-[var(--ll-mist)] text-[var(--ll-muted)] font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-7 pt-5 border-t border-[var(--ll-border)] flex flex-wrap items-center gap-5">
          <a
            href={linkHref}
            onClick={handleLinkClick}
            className="text-sm font-semibold text-[var(--ll-ink)] hover:text-[var(--ll-orange)] transition-colors inline-flex items-center gap-1.5"
          >
            View Case Study <span aria-hidden="true">→</span>
          </a>
          {safeLive && (
            <a
              href={safeLive}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="text-sm font-medium text-[var(--ll-teal)] hover:underline"
            >
              Live Website ↗
            </a>
          )}
          {safePub && (
            <a
              href={safePub}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="text-sm font-medium text-[var(--ll-teal)] hover:underline"
            >
              IEEE Publication ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
