import config from "@/config/config.json";
import { mdBlock, mdInline } from "@/lib/content";
import type { HomepageData } from "@/types";

export default function LeadGeneration({
  leadGeneration,
}: {
  leadGeneration: HomepageData["lead_generation"];
}) {
  return (
    <section className="section-box bg-transparent my-0 pb-0">
      <div className="container-sm">
        <div className="section-container pb-20">
          <div className="section-intro centralize">
            <h2
              className="title hasHighlight"
              dangerouslySetInnerHTML={{ __html: leadGeneration.title }}
            />
          </div>
          <div className="section-content">
            <div className="flex flex-col-reverse lg:flex-row gap-x-20 gap-y-10 items-start">
              <div className="lg:w-6/12">
                <h3 className="text-h5-sm font-bold mb-6">
                  {leadGeneration.subtitle}
                </h3>
                <div
                  className="space-y-4 text-text"
                  dangerouslySetInnerHTML={{
                    __html: mdBlock(leadGeneration.content),
                  }}
                />
                <ul className="green-tick-list [&>li]:mb-6 mt-10">
                  {leadGeneration.list.map((item) => (
                    <li
                      key={item}
                      dangerouslySetInnerHTML={{ __html: mdInline(item) }}
                    />
                  ))}
                </ul>
              </div>
              <div className="lg:w-6/12 w-full">
                <div className="bg-light rounded-4xl corner-squircle p-8 sm:p-10 border border-border">
                  <div className="mb-7">
                    <span className="text-xs font-medium uppercase tracking-wider text-primary">
                      Start a Conversation
                    </span>
                    <h3 className="text-h5 font-bold text-white mt-2">
                      Tell us what you are building
                    </h3>
                  </div>
                  <form action="/contact" method="GET" className="space-y-4">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      className="form-input w-full"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Work Email"
                      className="form-input w-full"
                    />
                    <select
                      name="service"
                      className="form-input w-full"
                      aria-label="Required service"
                    >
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
                    <button type="submit" className="btn btn-primary w-full mt-2">
                      {leadGeneration.button.label}
                    </button>
                  </form>
                  <p className="text-xs text-text-dark text-center mt-5">
                    Prefer email? Write directly to{" "}
                    <a
                      href={`mailto:${config.params.footer_email}`}
                      className="text-primary hover:underline"
                    >
                      {config.params.footer_email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr className="h-px bg-linear-to-r from-transparent from-10% via-white/50 to-90% to-transparent border-0" />
    </section>
  );
}
