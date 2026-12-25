import { sanitizeUrl, splitParagraphs } from "@/lib/utils";
import type { Project } from "@/types";

export interface ProjectDetailContentProps {
  project: Project;
}

export default function ProjectDetailContent({
  project,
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

  return (
    <div className="w-full">
      {/* Header */}
      <section className="section-ph pb-8 relative overflow-hidden">
        <div className="container relative">
          <div className="absolute top-0 left-0 w-full pointer-events-none">
            <div className="h-100 w-full overflow-hidden -translate-y-10">
              <canvas className="heroSporeCanvas w-full" />
            </div>
          </div>
          <div className="lg:max-w-4xl mx-auto text-center relative">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white mb-6">
              <span>{project.category || "Portfolio"}</span>
              {project.completion_date && (
                <>
                  <span className="text-white/40">•</span>
                  <span className="text-text">{project.completion_date}</span>
                </>
              )}
            </div>
            <h1 className="text-h3 lg:text-h1 mb-5 hasHighlight">
              {project.title || "Untitled Project"}
            </h1>
            {project.short_description && (
              <p className="text-text text-lg max-w-2xl mx-auto mb-8">
                {project.short_description}
              </p>
            )}

            {(safeLive || safeGithub || safePub) && (
              <div className="flex flex-wrap items-center justify-center gap-3">
                {safeLive && (
                  <a
                    href={safeLive}
                    target="_blank"
                    rel="noopener noreferrer"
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
                    className="btn btn-outline"
                  >
                    View Source ↗
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
        <div
          className="absolute left-1/2 top-0 -translate-y-1/2 -translate-x-1/2 size-160 xl:size-260 -z-20 blur-2xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, var(--color-primary) 0%, color-mix(in srgb, var(--color-primary) 65%, transparent) 22%, transparent 70%)",
          }}
        />
      </section>

      {/* Cover Image / Showcase Banner */}
      <section className="pb-8 relative z-10">
        <div className="container">
          <div className="relative rounded-3xl overflow-hidden bg-light border border-border/70 aspect-video lg:aspect-1000/520">
            {safeCover ? (
              <img
                src={safeCover}
                alt={project.title}
                className="w-full h-full object-cover"
                decoding="async"
                fetchPriority="high"
              />
            ) : (
              <div className="absolute inset-0 bg-linear-to-br from-primary-light/35 via-[#221108] to-body flex flex-col items-center justify-center p-8 text-center">
                {safeLogo && (
                  <img
                    src={safeLogo}
                    alt={project.client_name || project.title}
                    className="h-14 object-contain mb-6"
                  />
                )}
                <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-3">
                  {project.project_type || project.category}
                </p>
                <p className="font-secondary font-bold text-2xl sm:text-4xl lg:text-5xl text-white max-w-3xl">
                  {project.title || "Untitled Project"}
                </p>
                {project.tags && project.tags.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-2 mt-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-text-light"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Info Cards */}
      {infoItems.length > 0 && (
        <section className="section-sm pt-0">
          <div className="container">
            <div
              className={`grid gap-4 ${
                infoItems.length === 4
                  ? "grid-cols-2 lg:grid-cols-4"
                  : infoItems.length === 3
                    ? "grid-cols-1 sm:grid-cols-3"
                    : "grid-cols-2"
              }`}
            >
              {infoItems.map((item) => (
                <div
                  key={item.label}
                  className="bg-light border border-border/60 rounded-2xl p-6 py-8 lg:py-10 text-center"
                >
                  <p className="text-text-dark text-sm mb-2">{item.label}</p>
                  <p className="text-white font-semibold">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Overview */}
      {overviewParas.length > 0 && (
        <section className="section-sm">
          <div className="container">
            <div className="grid gap-8 items-start lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="text-h3 lg:text-h2 mb-3">
                  Project <span className="text-primary">Overview</span>
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-4">
                {overviewParas.map((para, i) => (
                  <p key={i} className="text-text text-lg leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Challenge & Testimonial */}
      {(challengeParas.length > 0 || project.testimonial?.quote) && (
        <section className="section-sm">
          <div className="container">
            <div
              className={`grid gap-8 items-start ${
                !(challengeParas.length > 0 && project.testimonial?.quote)
                  ? "grid-cols-1"
                  : "lg:grid-cols-2"
              }`}
            >
              {challengeParas.length > 0 && (
                <div className="bg-light/60 border border-border rounded-3xl p-8 xl:p-10">
                  <h2 className="text-h3 mb-5">The Challenge</h2>
                  <div className="space-y-4">
                    {challengeParas.map((para, i) => (
                      <p key={i} className="text-text leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {project.testimonial?.quote && (
                <div className="bg-light/80 border border-border rounded-3xl p-8 xl:p-10 relative">
                  <div className="text-white mb-6">
                    <svg width="45" height="28" viewBox="0 0 45 28" fill="none">
                      <path
                        d="M15.3955 0V10.9561H24.8691L16.5791 28H0L13.0264 0H15.3955ZM36.7109 0V10.9561H45L36.7109 28H21.3154L34.3418 0H36.7109Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                  <blockquote className="text-h6 text-white mb-6">
                    {project.testimonial.quote}
                  </blockquote>
                  {(project.testimonial.author || project.testimonial.role) && (
                    <div>
                      {project.testimonial.author && (
                        <p className="text-white font-semibold">
                          {project.testimonial.author}
                        </p>
                      )}
                      {(project.testimonial.role ||
                        project.testimonial.company) && (
                        <p className="text-text text-sm">
                          {[
                            project.testimonial.role,
                            project.testimonial.company,
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Solution & Key Features */}
      {(solutionParas.length > 0 || project.features.length > 0) && (
        <section className="section-sm">
          <div className="container">
            <div className="bg-light border border-border rounded-3xl p-8 xl:p-12">
              <div className="grid gap-10 items-start lg:grid-cols-2">
                <div>
                  <h2 className="text-h3 mb-5">
                    The <span className="text-primary">Solution</span>
                  </h2>
                  <div className="space-y-4">
                    {solutionParas.map((para, i) => (
                      <p key={i} className="text-text leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
                {project.features.length > 0 && (
                  <div>
                    <h3 className="text-h5 text-white mb-5">Key Features</h3>
                    <ul className="space-y-3.5">
                      {project.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 14 14"
                              fill="none"
                            >
                              <path
                                d="M2.917 7L5.25 9.333l5.833-5.833"
                                stroke="var(--color-primary)"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                          <span className="text-text">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Technologies & Tags */}
      {(project.technologies.length > 0 || project.tags.length > 0) && (
        <section className="section-sm">
          <div className="container">
            <div className="flex flex-col md:flex-row gap-8">
              {project.technologies.length > 0 && (
                <div className="flex-1 bg-white/5 border border-border rounded-2xl p-7">
                  <h3 className="text-h6 text-white mb-4">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-white text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {project.tags.length > 0 && (
                <div className="flex-1 bg-white/5 border border-border rounded-2xl p-7">
                  <h3 className="text-h6 text-white mb-4">Topics & Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1.5 rounded-full bg-white/5 border border-border text-text text-sm"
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
            <h2 className="text-h3 mb-6">Project Gallery</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {safeGallery.map((imgUrl, i) => (
                <div
                  key={`${imgUrl}-${i}`}
                  className="rounded-2xl overflow-hidden bg-light border border-border aspect-video"
                >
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
            <h2 className="text-h3 mb-6">Project Walkthrough</h2>
            <div className="rounded-3xl overflow-hidden border border-border bg-light">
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
            <h2 className="text-h3 lg:text-h2 mb-8">Verified Results</h2>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
              {project.results.map((metric, idx) => (
                <div
                  key={`${metric.label}-${idx}`}
                  className="bg-light border border-border rounded-3xl p-8 py-12 text-center"
                >
                  <div className="text-h2 leading-none font-bold font-secondary text-white mb-2">
                    {metric.value}
                  </div>
                  <p className="text-text">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
