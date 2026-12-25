import Link from "next/link";
import { readMarkdownEntry } from "@/lib/content";
import type { CtaSection } from "@/types";
import Badge from "./Badge";

export default function CallToAction() {
  const { data } = readMarkdownEntry<CtaSection>("sections/call-to-action.md");
  if (!data.enable) return null;

  return (
    <section className="section">
      <div className="container bg-light py-20 rounded-4xl relative overflow-hidden isolate">
        <div className="section-container">
          <div className="section-intro centralize">
            {data.badge && <Badge title={data.badge} />}
            <h2
              className="title hasHighlight lg:col-7"
              dangerouslySetInnerHTML={{ __html: data.title }}
            />
            <p className="subtitle text-h6-sm lg:col-6">{data.description}</p>
            {data.button?.enable && (
              <div className="flex flex-wrap justify-center items-center gap-4 mt-9">
                {data.button.link && (
                  <Link href={data.button.link} className="btn btn-primary">
                    {data.button.label}
                  </Link>
                )}
                {data.button.secondary_label && data.button.secondary_link && (
                  <Link
                    href={data.button.secondary_link}
                    className="btn btn-outline"
                  >
                    {data.button.secondary_label}
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
        <div
          className="absolute bottom-0 right-0 size-120 xl:size-280 blur-2xl translate-x-2/5 translate-y-1/2 -z-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 60%, white) 0%, var(--color-primary) 10%, transparent 60%)",
          }}
        />
        <div className="absolute top-1/2 -translate-y-1/2 h-1/2 w-full overflow-hidden pointer-events-none">
          <canvas className="heroSporeCanvas w-full" />
        </div>
      </div>
    </section>
  );
}
