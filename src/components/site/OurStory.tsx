import Link from "next/link";
import { readMarkdownEntry } from "@/lib/content";
import type { OurStorySection } from "@/types";

export default function OurStory() {
  const { data } = readMarkdownEntry<OurStorySection>("sections/our-story.md");
  if (!data.enable) return null;

  const initials = data.ceo.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <section className="section overflow-hidden">
      <div className="container">
        <div className="section-container">
          <div className="section-intro centralize">
            <h2
              className="title hasHighlight lg:col-8 mx-auto"
              dangerouslySetInnerHTML={{ __html: data.title }}
            />
          </div>
          <div className="section-content">
            <hr className="h-px bg-linear-to-r from-transparent from-3% via-white/40 to-97% to-transparent border-0" />
            <div className="relative max-w-220 mx-auto">
              <div className="p-6 py-16 xl:py-20 xl:px-15 border-x border-text/10">
                <div className="flex flex-col items-center text-center lg:max-w-3xl mx-auto">
                  <div>
                    {data.ceo.image ? (
                      <img
                        src={data.ceo.image}
                        alt={data.ceo.name}
                        width={176}
                        height={176}
                        loading="lazy"
                        decoding="async"
                        className="size-44 rounded-full mb-7 mx-auto object-cover"
                      />
                    ) : (
                      <div
                        className="size-36 rounded-full mb-7 mx-auto bg-linear-to-br from-primary/40 via-primary-light/40 to-light border border-primary/40 flex items-center justify-center shadow-[0_0_50px_rgba(255,160,87,0.22)]"
                        aria-hidden="true"
                      >
                        <span className="font-secondary font-bold text-4xl text-white tracking-tight">
                          {initials || "LL"}
                        </span>
                      </div>
                    )}
                    <p className="text-white font-semibold">{data.ceo.name}</p>
                    <p className="text-text-dark text-sm">{data.ceo.role}</p>
                  </div>

                  <div
                    className="text-h6 mt-12 mb-14 text-left mx-auto"
                    dangerouslySetInnerHTML={{ __html: data.letter }}
                  />

                  {data.letter_points.length > 0 && (
                    <>
                      <div className="text-h6 text-white font-semibold text-center mb-7">
                        {data.letter_points_title ?? "How our team works:"}
                      </div>
                      <div className="flex flex-col gap-y-5 relative vertical-bg-line w-full max-w-xl">
                        {data.letter_points.map((point) => (
                          <div
                            key={point}
                            className="bg-linear-to-tl from-border to-body border border-border px-8 w-full py-3 rounded-full flex items-center justify-center relative z-10 gap-x-2"
                          >
                            <span className="font-semibold text-white text-base sm:text-lg">
                              {point}
                            </span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {data.closing_content && (
                    <p className="mt-14 text-h6 text-text">
                      {data.closing_content}
                    </p>
                  )}

                  {data.button?.enable && (
                    <div className="mt-10 flex flex-wrap justify-center gap-4">
                      <Link href={data.button.link} className="btn btn-primary py-4">
                        {data.button.label}
                      </Link>
                      {data.button.secondary_label &&
                        data.button.secondary_link && (
                          <Link
                            href={data.button.secondary_link}
                            className="btn btn-outline py-4"
                          >
                            {data.button.secondary_label}
                          </Link>
                        )}
                    </div>
                  )}
                </div>
              </div>
              <div className="size-2 bg-white absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2" />
              <div className="size-2 bg-white absolute right-0 top-0 translate-x-1/2 -translate-y-1/2" />
              <div className="size-2 bg-white absolute left-0 bottom-0 -translate-x-1/2 translate-y-1/2" />
              <div className="size-2 bg-white absolute right-0 bottom-0 translate-x-1/2 translate-y-1/2" />
            </div>
            <hr className="h-px bg-linear-to-r from-transparent from-3% via-white/40 to-97% to-transparent border-0" />
          </div>
        </div>
      </div>
      <div className="absolute inset-0 grid place-items-center size-full -z-10 translate-y-10 pointer-events-none">
        <div className="size-180 xl:size-300 bg-radial from-primary/40 to-transparent from-0% to-70% rounded-full" />
      </div>
    </section>
  );
}
