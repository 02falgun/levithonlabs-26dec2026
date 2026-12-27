"use client";

import React from "react";
import { sanitizeUrl, splitParagraphs } from "@/lib/supabase";
import type { Project } from "@/types";
import DotWavePattern from "@/components/site/DotWavePattern";

export interface ProjectDetailContentProps {
  project: Project;
  previewMode?: boolean;
  isMobilePreview?: boolean;
}

export default function ProjectDetailContent({
  project,
  previewMode = false,
  isMobilePreview = false,
}: ProjectDetailContentProps) {
  const safeCover = sanitizeUrl(project.cover_image);
  const safeLogo = sanitizeUrl(project.client_logo);
  const safeLive = sanitizeUrl(project.live_url);
  const safeGithub = sanitizeUrl(project.github_url);
  const safePub = sanitizeUrl(project.publication_url);
  const safeVideo = sanitizeUrl(project.video_url);
  const safeGallery = (project.gallery ?? [])
    .map((u) => sanitizeUrl(u))
    .filter((u): u is string => Boolean(u));

  const infoItems = [
    project.client_name ? { label: "Client", value: project.client_name } : null,
    project.industry ? { label: "Industry", value: project.industry } : null,
    project.location ? { label: "Location", value: project.location } : null,
    project.project_type
      ? { label: "Type", value: project.project_type }
      : project.completion_date
        ? { label: "Year", value: project.completion_date }
        : null,
  ].filter((x): x is { label: string; value: string } => Boolean(x));

  const overviewParas = splitParagraphs(
    project.overview || project.description || project.short_description,
  );
  const challengeParas = splitParagraphs(project.challenge);
  const solutionParas = splitParagraphs(project.solution);

  const handleLinkClick = (e: React.MouseEvent) => {
    if (previewMode) e.preventDefault();
  };

  return (
    <div className="w-full">
      {/* Adaptive Light-Orange Project Header */}
      <section className="ll-navy-band relative overflow-hidden border-b pt-32 pb-20 lg:pt-36 lg:pb-24">
        <DotWavePattern className="absolute right-0 bottom-0 w-96 lg:w-[460px] opacity-85" />
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded ll-band-pill text-xs font-semibold uppercase tracking-wider mb-5">
              <span>{project.category || "Portfolio"}</span>
              {project.completion_date && (
                <>
                  <span className="opacity-50">•</span>
                  <span className="ll-band-heading">{project.completion_date}</span>
                </>
              )}
            </div>
            <h1
              className={`${
                isMobilePreview ? "text-3xl" : "text-3xl sm:text-4xl lg:text-5xl"
              } font-bold ll-band-heading leading-[1.1] mb-5`}
            >
              {project.title || "Untitled Project"}
            </h1>
            {project.short_description && (
              <p className="ll-band-body text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
                {project.short_description}
              </p>
            )}
            {(safeLive || safeGithub || safePub) && (
              <div className="flex flex-wrap gap-3">
                {safeLive && (
                  <a
                    href={safeLive}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleLinkClick}
                    className="btn btn-primary"
                  >
                    Visit Live Website ↗
                  </a>
                )}
                {safePub && (
                  <a
                    href={safePub}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleLinkClick}
                    className="btn btn-primary"
                  >
                    View Publication ↗
                  </a>
                )}
                {safeGithub && (
                  <a
                    href={safeGithub}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleLinkClick}
                    className="btn btn-outline-light"
                  >
                    View Source ↗
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-linear-to-r from-[#F28430] via-[#FDBA74] to-transparent" />
      </section>

      {/* Overlapping Info Cards */}
      {infoItems.length > 0 && (
        <section className="relative z-20 -mt-10 pb-8">
          <div className="container">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {infoItems.map((item, i) => (
                <div
                  key={item.label}
                  className={`ll-card p-6 border-t-4 ${
                    i % 2 === 0
                      ? "border-t-[var(--ll-orange)]"
                      : "border-t-[var(--ll-teal)]"
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ll-muted)] mb-1">
                    {item.label}
                  </p>
                  <p className="text-[var(--ll-ink)] font-bold text-base">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Cover Banner */}
      {safeCover && (
        <section className="py-6">
          <div className="container">
            <div className="ll-card overflow-hidden aspect-video lg:aspect-[16/7]">
              <img
                src={safeCover}
                alt={project.title}
                className="w-full h-full object-cover"
                decoding="async"
              />
            </div>
          </div>
        </section>
      )}

      {/* Overview */}
      {overviewParas.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4">
                <span className="ll-eyebrow mb-3">Summary</span>
                <h2 className="text-3xl font-bold text-[var(--ll-ink)]">
                  Project Overview
                </h2>
                {safeLogo && (
                  <img
                    src={safeLogo}
                    alt={project.client_name || project.title}
                    className="h-10 object-contain mt-6"
                  />
                )}
              </div>
              <div className="lg:col-span-8 space-y-4">
                {overviewParas.map((para, i) => (
                  <p key={i} className="text-[var(--ll-body)] text-lg leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Challenge & Solution */}
      {(challengeParas.length > 0 || solutionParas.length > 0 || project.features.length > 0) && (
        <section className="section ll-mist-band border-y border-[var(--ll-border)]">
          <div className="container space-y-6">
            {challengeParas.length > 0 && (
              <div className="ll-card p-8 lg:p-10 border-l-4 border-l-[var(--ll-orange)]">
                <h2 className="text-2xl font-bold text-[var(--ll-ink)] mb-4">
                  The Challenge
                </h2>
                <div className="space-y-3">
                  {challengeParas.map((para, i) => (
                    <p key={i} className="text-[var(--ll-body)] leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {(solutionParas.length > 0 || project.features.length > 0) && (
              <div className="ll-card p-8 lg:p-10 border-l-4 border-l-[var(--ll-teal)]">
                <div className="grid lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-6">
                    <h2 className="text-2xl font-bold text-[var(--ll-ink)] mb-4">
                      The Solution
                    </h2>
                    <div className="space-y-3">
                      {solutionParas.map((para, i) => (
                        <p key={i} className="text-[var(--ll-body)] leading-relaxed">
                          {para}
                        </p>
                      ))}
                    </div>
                  </div>
                  {project.features.length > 0 && (
                    <div className="lg:col-span-6">
                      <h3 className="text-lg font-bold text-[var(--ll-ink)] mb-4">
                        Key Features
                      </h3>
                      <ul className="space-y-3">
                        {project.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="size-5 rounded-full bg-[var(--ll-teal)]/15 text-[var(--ll-teal)] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                              ✓
                            </span>
                            <span className="text-[var(--ll-ink)] text-sm font-medium">
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Technologies & Tags */}
      {(project.technologies.length > 0 || project.tags.length > 0) && (
        <section className="section-sm">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-6">
              {project.technologies.length > 0 && (
                <div className="ll-card p-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--ll-muted)] mb-4">
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-md bg-[var(--ll-orange-soft)] text-[var(--ll-orange)] text-xs font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {project.tags.length > 0 && (
                <div className="ll-card p-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--ll-muted)] mb-4">
                    Topics &amp; Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-md bg-[var(--ll-mist)] border border-[var(--ll-border)] text-[var(--ll-ink)] text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      {safeGallery.length > 0 && (
        <section className="section-sm">
          <div className="container">
            <h2 className="text-2xl font-bold text-[var(--ll-ink)] mb-6">
              Project Gallery
            </h2>
            <div className="grid md:grid-cols-2 gap-5">
              {safeGallery.map((imgUrl, i) => (
                <div key={`${imgUrl}-${i}`} className="ll-card overflow-hidden aspect-video">
                  <img
                    src={imgUrl}
                    alt={`${project.title} screenshot ${i + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Video */}
      {safeVideo && (
        <section className="section-sm">
          <div className="container">
            <h2 className="text-2xl font-bold text-[var(--ll-ink)] mb-6">
              Project Walkthrough
            </h2>
            <div className="ll-card overflow-hidden">
              <video
                src={safeVideo}
                controls
                preload="metadata"
                className="w-full aspect-video object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* Verified Results */}
      {project.results && project.results.length > 0 && (
        <section className="section-sm">
          <div className="container">
            <h2 className="text-2xl font-bold text-[var(--ll-ink)] mb-6">
              Verified Results
            </h2>
            <div className="grid md:grid-cols-3 gap-5">
              {project.results.map((metric, idx) => (
                <div key={`${metric.label}-${idx}`} className="ll-card p-8 text-center">
                  <div className="text-4xl font-bold font-secondary text-[var(--ll-orange)] mb-2">
                    {metric.value}
                  </div>
                  <p className="text-[var(--ll-body)] text-sm">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
