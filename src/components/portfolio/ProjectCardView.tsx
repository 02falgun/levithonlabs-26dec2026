"use client";

import React from "react";
import { sanitizeUrl } from "@/lib/utils";
import type { Project } from "@/types";

export interface ProjectCardViewProps {
  project: Project;
  href?: string;
  previewMode?: boolean;
  index?: number;
}

export default function ProjectCardView({
  project,
  href,
  previewMode = false,
  index,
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
    <article className="group flex flex-col gap-3">
      {/* Upper Large Rounded Visual Card */}
      <a
        href={linkHref}
        onClick={handleLinkClick}
        className="block relative aspect-[16/11] rounded-2xl overflow-hidden bg-[#1B1717] border border-[var(--hp-border)]"
      >
        {safeCover ? (
          <>
            <img
              src={safeCover}
              alt={project.title || "Project cover"}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-[#1B1717]/40 group-hover:bg-[#1B1717]/25 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center p-8">
              {safeLogo ? (
                <img
                  src={safeLogo}
                  alt={project.client_name || project.title}
                  className="max-h-12 max-w-52 object-contain"
                />
              ) : (
                <span className="font-secondary font-bold text-3xl sm:text-4xl text-white text-center tracking-tight">
                  {project.title}
                </span>
              )}
            </div>
          </>
        ) : (
          <div className="absolute inset-0 ll-monogram-panel p-8 sm:p-10 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.06em]">
              <span className="text-[#919191]">{project.category}</span>
              <span className="text-[#F12602] font-bold tabular-nums">
                {numLabel ? `/ ${numLabel}` : project.featured ? "Featured" : "↗"}
              </span>
            </div>
            <div className="my-auto py-6">
              <h3 className="font-secondary font-bold text-3xl sm:text-4xl lg:text-[42px] text-white leading-[1.08] tracking-[-0.03em] group-hover:text-[#F12602] transition-colors">
                {project.title}
              </h3>
              {(project.client_name || project.location) && (
                <p className="text-sm text-[#919191] mt-3">
                  {[project.client_name, project.location]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              )}
            </div>
            <div className="flex items-center justify-between text-xs text-[#919191] pt-4 border-t border-white/10">
              <span className="line-clamp-1 pr-4">
                {project.project_type || project.industry || "Case Study"}
              </span>
              <span className="text-white group-hover:text-[#F12602] transition-colors shrink-0 font-semibold">
                View ↗
              </span>
            </div>
          </div>
        )}
      </a>

      {/* Detached Pure White Meta Bar Underneath (exact Hapto signature) */}
      <div className="hp-card px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <a
          href={linkHref}
          onClick={handleLinkClick}
          className="font-secondary font-bold text-lg sm:text-xl text-[var(--hp-ink)] hover:text-[#F12602] transition-colors"
        >
          {project.title || "Untitled Project"}
        </a>

        <div className="flex flex-wrap items-center gap-2">
          {displayTags.length > 0 ? (
            displayTags.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1 rounded-full border border-[var(--hp-border)] text-xs font-medium text-[var(--hp-eyebrow)] capitalize"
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
