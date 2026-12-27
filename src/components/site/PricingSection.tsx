"use client";

import Link from "next/link";
import { useState } from "react";
import type { PricingData } from "@/types";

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
      className={`section ${isHome ? "" : "pt-12"}`}
      id="pricing"
    >
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          {isHome ? (
            <div className="max-w-2xl">
              <span className="ll-eyebrow mb-3">Indicative Pricing</span>
              <h2
                className="text-3xl lg:text-4xl font-bold hasHighlight mb-3"
                dangerouslySetInnerHTML={{ __html: sectionTitle }}
              />
              {sectionContent && (
                <p className="text-[var(--ll-body)]">{sectionContent}</p>
              )}
            </div>
          ) : (
            <div className="text-sm text-[var(--ll-muted)]">
              Toggle currency to compare indicative starting estimates:
            </div>
          )}

          <div className="price-togger self-start lg:self-auto" role="group" aria-label="Select currency">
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
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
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
                className={`ll-card p-8 flex flex-col justify-between relative overflow-hidden ${
                  plan.is_featured
                    ? "border-[var(--ll-orange)] shadow-lg"
                    : "ll-card-hover"
                }`}
              >
                <div
                  className={`h-1 w-full absolute top-0 left-0 ${
                    plan.is_featured
                      ? "bg-[var(--ll-orange)]"
                      : "bg-[var(--ll-teal)]"
                  }`}
                />

                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <h3 className="text-lg font-bold text-[var(--ll-ink)]">
                      {plan.title}
                    </h3>
                    {plan.is_featured && (
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded bg-[var(--ll-orange-soft)] text-[var(--ll-orange)] whitespace-nowrap">
                        {plan.offer_text ?? "Popular"}
                      </span>
                    )}
                  </div>

                  <div className="mb-5 pb-5 border-b border-[var(--ll-border)]">
                    {isCustom ? (
                      <>
                        <div className="text-3xl font-bold font-secondary text-[var(--ll-ink)]">
                          Custom
                        </div>
                        <p className="text-xs text-[var(--ll-muted)] mt-1">
                          Tailored proposal & scope
                        </p>
                      </>
                    ) : (
                      <>
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--ll-muted)] mb-1">
                          {plan.price_prefix ?? "Starting from"}
                        </span>
                        <div className="text-3xl font-bold font-secondary text-[var(--ll-ink)]">
                          {displayPrice}
                        </div>
                        <span className="block text-xs text-[var(--ll-muted)] mt-1">
                          {plan.price_suffix ?? "indicative minimum"}
                        </span>
                      </>
                    )}
                  </div>

                  <p className="text-sm text-[var(--ll-body)] mb-6 leading-relaxed">
                    {plan.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li
                        key={f.label}
                        className="flex items-start gap-2.5 text-sm"
                      >
                        {f.included ? (
                          <span className="size-4.5 rounded-full bg-[var(--ll-teal)]/15 text-[var(--ll-teal)] flex items-center justify-center shrink-0 mt-0.5 text-[11px] font-bold">
                            ✓
                          </span>
                        ) : (
                          <span className="size-4.5 rounded-full bg-[var(--ll-mist)] text-[var(--ll-muted)] flex items-center justify-center shrink-0 mt-0.5 text-[11px]">
                            –
                          </span>
                        )}
                        <span
                          className={
                            f.included
                              ? "text-[var(--ll-ink)]"
                              : "text-[var(--ll-muted)]"
                          }
                        >
                          {f.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {plan.button.enable && (
                  <Link
                    href={contactUrl}
                    className={`btn w-full ${
                      plan.is_featured ? "btn-primary" : "btn-outline"
                    }`}
                  >
                    {plan.button.label}
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        {data.disclaimer && (
          <p className="text-xs text-[var(--ll-muted)] max-w-4xl mt-8 leading-relaxed">
            {data.disclaimer}
          </p>
        )}
      </div>
    </section>
  );
}
