import type { OurFeaturesSection } from "@/types";

export default function FeaturesGrid({
  ourFeatures,
}: {
  ourFeatures: OurFeaturesSection;
}) {
  const description = ourFeatures.content ?? ourFeatures.subtitle ?? "";

  return (
    <section className="section-box mx-5 relative isolate overflow-hidden">
      <div className="container">
        <div className="section-container">
          <div className="section-intro centralize">
            <h2
              className="title hasHighlight"
              dangerouslySetInnerHTML={{ __html: ourFeatures.title }}
            />
            {description && <p className="subtitle">{description}</p>}
          </div>
          <div className="section-content">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-r border-text-light/5 border-b">
              {ourFeatures.items.map((item) => (
                <div
                  key={item.title}
                  className="p-8 xl:px-10 xl:py-11 border-t border-l border-text-light/5 relative"
                >
                  <img
                    src={item.logo}
                    alt={`${item.title} icon`}
                    width={28}
                    height={28}
                    loading="lazy"
                    decoding="async"
                    className="mb-6 mx-auto"
                  />
                  <h3 className="text-h5-sm font-bold mb-4 text-center">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-center text-text-dark">
                      {item.description}
                    </p>
                  )}
                  {[
                    "top-0 left-0 -translate-x-1/2 -translate-y-1/2",
                    "top-0 right-0 translate-x-1/2 -translate-y-1/2",
                    "bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
                    "bottom-0 right-0 translate-x-1/2 translate-y-1/2",
                  ].map((pos) => (
                    <svg
                      key={pos}
                      data-is-starred={String(item.is_starred)}
                      className={`absolute z-10 ${pos} hidden`}
                      width="23"
                      height="23"
                      viewBox="0 0 23 23"
                      fill="none"
                    >
                      <path
                        opacity="0.5"
                        d="M11.5 0C11.5 0 11.3776 6.44974 13.9639 9.03606C16.5503 11.6224 23 11.5 23 11.5C23 11.5 16.5503 11.3776 13.9639 13.9639C11.3776 16.5503 11.5 23 11.5 23C11.5 23 11.6224 16.5503 9.03606 13.9639C6.44974 11.3776 0 11.5 0 11.5C0 11.5 6.44974 11.6224 9.03606 9.03606C11.6224 6.44974 11.5 0 11.5 0Z"
                        fill="var(--color-text-light)"
                      />
                    </svg>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 -z-10 pointer-events-none">
        <svg width="1880" height="706" viewBox="0 0 1880 706" fill="none">
          <g filter="url(#filter0_f_feat)">
            <path
              d="M265 598.973C173.931 658.402 -22.5806 807.13 -125 857.275V910H1750C1691.94 910 1142.76 643.191 986.456 530.174C472.864 158.816 488.018 453.438 265 598.973Z"
              fill="url(#paint0_linear_feat)"
            />
          </g>
          <defs>
            <filter
              id="filter0_f_feat"
              x="-475"
              y="0"
              width="2575"
              height="1260"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="175" result="effect1" />
            </filter>
            <linearGradient
              id="paint0_linear_feat"
              x1="641.165"
              y1="334"
              x2="641.165"
              y2="909.999"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--color-primary-light)" />
              <stop offset="1" stopColor="var(--color-primary)" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
