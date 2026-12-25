import { sanitizeUrl } from "@/lib/utils";
import type { Project } from "@/types";

export interface ProjectCardViewProps {
  project: Project;
  href?: string;
}

function getCategoryAccent(category: string): string {
  const normalized = category.toLowerCase();
  if (normalized.includes("ai") || normalized.includes("intelligence") || normalized.includes("research")) {
    return "from-primary/40 via-primary-light/25 to-body";
  }
  if (normalized.includes("multimedia") || normalized.includes("creative")) {
    return "from-[#FF8C42]/40 via-primary-light/20 to-body";
  }
  if (normalized.includes("marketing") || normalized.includes("strategy")) {
    return "from-primary-light/45 via-primary/20 to-body";
  }
  return "from-primary-light/35 via-[#2A160C] to-body";
}

export default function ProjectCardView({
  project,
  href,
}: ProjectCardViewProps) {
  const linkHref = href ?? `/portfolio/${project.slug}`;
  const safeCover = sanitizeUrl(project.cover_image);
  const safeLogo = sanitizeUrl(project.client_logo);
  const safeLive = sanitizeUrl(project.live_url);
  const safePub = sanitizeUrl(project.publication_url);
  const badgeText = project.project_type || project.category || "Project";
  const displayDesc =
    project.short_description || project.description || "";

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <div className="relative overflow-hidden rounded-2xl min-h-72 lg:min-h-80 bg-light border border-border/60">
        {safeCover ? (
          <>
            <img
              src={safeCover}
              alt={project.title || "Project cover"}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-linear-to-t from-dark/85 via-dark/20 to-transparent" />
          </>
        ) : (
          <div
            className={`absolute inset-0 bg-linear-to-br ${getCategoryAccent(project.category)} flex flex-col justify-between p-8`}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-medium tracking-wider uppercase text-white/70 px-3 py-1 rounded-full bg-white/10 border border-white/10">
                {project.category || "Portfolio"}
              </span>
              {project.featured && (
                <span className="text-xs font-medium text-primary px-3 py-1 rounded-full bg-primary/15 border border-primary/30">
                  Featured
                </span>
              )}
            </div>
            <div>
              <div className="font-secondary font-bold text-3xl lg:text-4xl text-white leading-tight tracking-tight">
                {project.title || "Untitled Project"}
              </div>
              {(project.client_name || project.location) && (
                <p className="text-sm text-text/80 mt-3">
                  {[project.client_name, project.location]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              )}
            </div>
            <div className="size-64 rounded-full bg-radial from-primary/30 to-transparent blur-2xl pointer-events-none absolute -bottom-24 -right-24" />
          </div>
        )}

        {safeCover && (safeLogo || project.client_name) && (
          <div className="absolute bottom-0 left-0 p-6 lg:p-8 flex items-center gap-3">
            {safeLogo ? (
              <img
                src={safeLogo}
                alt={project.client_name || project.title}
                className="h-8 max-w-44 object-contain"
                loading="lazy"
                decoding="async"
              />
            ) : (
              <span className="text-sm font-semibold text-white/90 bg-dark/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
                {project.client_name}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="p-8 xl:p-10 rounded-2xl bg-light border border-border flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-8">
            <div className="px-4 py-1.5 bg-white text-dark rounded-lg text-sm font-medium max-w-max">
              {badgeText}
            </div>
            {project.industry && (
              <span className="px-3 py-1.5 bg-white/5 border border-border text-text text-xs rounded-lg">
                {project.industry}
              </span>
            )}
          </div>

          <h3 className="text-h4 font-bold text-white mb-3 hover:text-primary transition-colors duration-200">
            <a href={linkHref}>
              {project.title || "Untitled Project"}
            </a>
          </h3>

          {displayDesc && (
            <p className="text-text-dark text-lg leading-relaxed">
              {displayDesc}
            </p>
          )}

          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {project.tags.slice(0, 5).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-text-light"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-10">
          {project.results && project.results.length > 0 && (
            <div className="flex items-center gap-10 mb-8 pt-6 border-t border-border/70">
              {project.results.slice(0, 2).map((stat, idx) => (
                <div key={`${stat.label}-${idx}`} className="flex flex-col">
                  <div className="text-h3 font-bold font-secondary text-white">
                    {stat.value}
                  </div>
                  <p className="text-sm text-text tracking-wide">{stat.label}</p>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border/60">
            <a
              href={linkHref}
              className="text-sm font-semibold text-white hover:text-primary transition-colors inline-flex items-center gap-2"
            >
              View Project Details
              <span aria-hidden="true">→</span>
            </a>

            {safeLive && (
              <a
                href={safeLive}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-dark hover:text-white transition-colors"
              >
                Live Site ↗
              </a>
            )}

            {safePub && (
              <a
                href={safePub}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-dark hover:text-white transition-colors"
              >
                Publication ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
