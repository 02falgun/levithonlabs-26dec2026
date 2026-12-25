"use client";

import Link from "next/link";
import { useState } from "react";
import type { PricingData } from "@/types";
import GradientBlob from "./GradientBlob";

export default function PricingSection({
  data,
  title,
  content,
  isHome = true,
}: {
  data: PricingData;
  title?: string;
  content?: string;
  isHome?: boolean;
}) {
  const [currency, setCurrency] = useState<"NPR" | "USD">("NPR");
  const isUsd = currency === "USD";

  const sectionTitle = title ?? data.page_header?.title ?? "";
  const sectionContent = content ?? data.page_header?.content ?? "";

  return (
    <section
      className={`section-box ${isHome ? "" : "pt-0"} my-0 bg-transparent`}
      id="pricing"
    >
      <div className="container">
        <div className="section-container">
          {isHome && (
            <div className="section-intro centralize">
              <h2
                className="title hasHighlight"
                dangerouslySetInnerHTML={{ __html: sectionTitle }}
              />
              {sectionContent && <p className="subtitle">{sectionContent}</p>}
            </div>
          )}

          <div className="section-content">
            <div className="pricing-container">
              <div className="price-togger" role="group" aria-label="Select currency">
                <button
                  type="button"
                  onClick={() => setCurrency("NPR")}
                  className={`price-toggler-btn ${!isUsd ? "active" : ""}`}
                >
                  {data.toggler?.monthly_label ?? "NPR"}
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency("USD")}
                  className={`price-toggler-btn ${isUsd ? "active" : ""}`}
                >
                  {data.toggler?.yearly_label ?? "USD"}
                </button>
              </div>

              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7 relative z-10">
                {data.plans.map((plan) => {
                  const displayPrice = isUsd ? plan.yearly_price : plan.price;
                  const isCustom = displayPrice.toLowerCase() === "custom";
                  const serviceParam = plan.service_key || plan.title;
                  const contactUrl = `/contact?service=${encodeURIComponent(
                    serviceParam,
                  )}&currency=${currency}`;

                  return (
                    <div
                      key={plan.title}
                      className={`py-10 px-7 rounded-3xl text-left relative flex flex-col justify-between ${
                        plan.is_featured
                          ? "bg-light/50 overflow-hidden border border-primary/40"
                          : "bg-light/80 border border-border/60"
                      }`}
                    >
                      {plan.is_featured && (
                        <>
                          <div className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/2 grid place-items-center -z-10 pointer-events-none">
                            <div className="size-160 bg-radial from-primary to-transparent from-0% to-70% rounded-full" />
                          </div>
                          <div className="absolute top-6 right-5 bg-primary/80 text-white text-xs font-semibold py-1.5 px-3 rounded-lg">
                            {plan.offer_text ?? "Popular Scope"}
                          </div>
                        </>
                      )}

                      <div>
                        <div className="mb-8 leading-none min-h-14">
                          {isCustom ? (
                            <div className="text-white text-h3 font-semibold">
                              Custom
                              <span className="block mt-2 text-xs font-normal text-text-dark">
                                Tailored proposal & scope
                              </span>
                            </div>
                          ) : (
                            <div
                              key={currency}
                              className="text-white text-h3 font-semibold price-tag active"
                            >
                              <span className="block text-xs font-normal text-text-dark mb-1.5">
                                {plan.price_prefix ?? "Starting from"}
                              </span>
                              {displayPrice}
                              <span className="block mt-1.5 text-xs font-normal text-text-dark">
                                {plan.price_suffix ?? "indicative minimum"}
                              </span>
                            </div>
                          )}
                        </div>

                        <h3 className="text-h6 text-white mb-4">{plan.title}</h3>
                        <p className="text-text-dark mb-6">{plan.description}</p>

                        {plan.button.enable && (
                          <Link
                            href={contactUrl}
                            className={`btn w-full text-center mb-8 ${
                              plan.is_featured ? "btn-primary" : "btn-outline"
                            }`}
                          >
                            {plan.button.label}
                          </Link>
                        )}

                        <div className="text-white font-bold mb-5">
                          Typical Scope
                        </div>

                        <ul className="space-y-4">
                          {plan.features.map((f) => (
                            <li
                              key={f.label}
                              className="flex items-start gap-x-3.5 text-sm sm:text-base"
                            >
                              {f.included ? (
                                <svg
                                  className="shrink-0 mt-0.5"
                                  width="22"
                                  height="22"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                >
                                  <rect
                                    width="24"
                                    height="24"
                                    rx="6"
                                    fill="var(--color-primary)"
                                  />
                                  <path
                                    d="M11.1799 15.6864L17.6989 8.82757C18.1004 8.40902 18.1004 7.73247 17.6989 7.31392C17.2974 6.89536 16.6484 6.89536 16.2468 7.31392L10.4539 13.4159L7.75315 10.5847C7.35164 10.1661 6.70265 10.1661 6.30113 10.5847C5.89962 11.0032 5.89962 11.6798 6.30113 12.0983L9.72792 15.6864C9.92816 15.8951 10.191 16 10.4539 16C10.7168 16 10.9797 15.8951 11.1799 15.6864Z"
                                    fill="white"
                                  />
                                </svg>
                              ) : (
                                <svg
                                  className="shrink-0 mt-0.5"
                                  width="22"
                                  height="22"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                >
                                  <rect
                                    opacity="0.2"
                                    width="24"
                                    height="24"
                                    rx="6"
                                    fill="var(--color-text-light)"
                                  />
                                  <rect
                                    x="18"
                                    y="11"
                                    width="2"
                                    height="12"
                                    rx="1"
                                    transform="rotate(90 18 11)"
                                    fill="white"
                                    fillOpacity="0.4"
                                  />
                                </svg>
                              )}
                              <span className="text-text">{f.label}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>

              {data.disclaimer && (
                <p className="text-center text-sm text-text-dark max-w-3xl mx-auto mt-10">
                  {data.disclaimer}
                </p>
              )}
            </div>
            <GradientBlob />
          </div>
        </div>
      </div>
    </section>
  );
}
