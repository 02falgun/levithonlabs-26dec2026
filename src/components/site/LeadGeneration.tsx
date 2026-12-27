import config from "@/config/config.json";
import { mdBlock, mdInline } from "@/lib/content";
import type { HomepageData } from "@/types";
import DotWavePattern from "./DotWavePattern";

export default function LeadGeneration({
  leadGeneration,
}: {
  leadGeneration: HomepageData["lead_generation"];
}) {
  return (
    <section className="section ll-navy-band border-y relative overflow-hidden">
      <DotWavePattern className="absolute left-0 bottom-0 w-96 opacity-60" />
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] ll-band-accent block mb-4">
              Start a Project
            </span>
            <h2
              className="text-3xl lg:text-4xl font-bold ll-band-heading hasHighlight mb-5"
              dangerouslySetInnerHTML={{ __html: leadGeneration.title }}
            />
            <p className="text-lg ll-band-heading font-medium mb-4">
              {leadGeneration.subtitle}
            </p>
            <div
              className="space-y-3 ll-band-body text-sm sm:text-base mb-8"
              dangerouslySetInnerHTML={{
                __html: mdBlock(leadGeneration.content),
              }}
            />
            <ul className="space-y-3">
              {leadGeneration.list.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm ll-band-body">
                  <span className="size-5 rounded-full bg-[var(--ll-orange-soft)] border border-[var(--ll-orange-border)] text-[var(--ll-orange)] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </span>
                  <span dangerouslySetInnerHTML={{ __html: mdInline(item) }} />
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[var(--ll-surface)] border border-[var(--ll-border)] rounded-xl p-8 lg:p-10 shadow-xl">
              <h3 className="text-xl font-bold text-[var(--ll-ink)] mb-1">
                Tell us what you are building
              </h3>
              <p className="text-sm text-[var(--ll-muted)] mb-6">
                Quick project brief — continues directly to our full inquiry form.
              </p>
              <form action="/contact" method="GET" className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--ll-ink)] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Full name"
                    className="ll-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--ll-ink)] mb-1.5">
                    Work Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    className="ll-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--ll-ink)] mb-1.5">
                    Service Area
                  </label>
                  <select name="service" className="ll-input">
                    <option value="">Select a service (optional)</option>
                    <option value="Software & App Development">
                      Software & App Development
                    </option>
                    <option value="AI Research & Technology">
                      AI Research & Technology
                    </option>
                    <option value="Multimedia Production">
                      Multimedia Production
                    </option>
                    <option value="Digital Marketing & Strategy">
                      Digital Marketing & Strategy
                    </option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary w-full mt-2">
                  {leadGeneration.button.label} →
                </button>
              </form>
              <p className="text-xs text-[var(--ll-muted)] text-center mt-4">
                Or email{" "}
                <a
                  href={`mailto:${config.params.footer_email}`}
                  className="text-[var(--ll-orange)] font-semibold hover:underline"
                >
                  {config.params.footer_email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
