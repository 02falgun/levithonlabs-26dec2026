"use client";

import Link from "next/link";
import { useState } from "react";
import config from "@/config/config.json";
import type { PricingData } from "@/types";

export default function HaptoPricingSplit({ data }: { data: PricingData }) {
  const [currency, setCurrency] = useState<"NPR" | "USD">("NPR");
  const [selectedIdx, setSelectedIdx] = useState(1); // Business / Corporate default
  const [copied, setCopied] = useState(false);

  const isUsd = currency === "USD";
  const selectablePlans = data.plans.slice(0, 5);
  const activePlan = selectablePlans[selectedIdx] ?? selectablePlans[0];
  const displayPrice = activePlan
    ? isUsd
      ? activePlan.yearly_price
      : activePlan.price
    : "Custom";

  const email = config.params.footer_email;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-stretch">
      {/* Left 60%: Main Project Plan Card */}
      <div className="lg:col-span-7 hp-card p-7 sm:p-10 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex items-start gap-4">
              <div className="size-12 rounded-xl bg-[#F12602] text-white flex items-center justify-center shrink-0 text-lg font-bold">
                ⚡
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[var(--hp-ink)] leading-snug">
                  Complete digital growth solution
                </h3>
                <p className="text-sm text-[var(--hp-body)] mt-1">
                  Indicative starting prices across websites, e-commerce, custom platforms &amp; SaaS.
                </p>
              </div>
            </div>
          </div>

          {/* Plan Selector Chips */}
          <div className="flex flex-wrap gap-2 mb-5">
            {selectablePlans.map((plan, idx) => (
              <button
                key={plan.title}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  idx === selectedIdx
                    ? "bg-[#1B1717] text-white"
                    : "bg-[var(--hp-soft)] text-[var(--hp-body)] hover:text-[#F12602]"
                }`}
              >
                {plan.title}
              </button>
            ))}
          </div>

          {/* Nested Soft-Gray Price Bar */}
          <div className="hp-soft-box p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
            <div>
              <span className="text-xs uppercase tracking-[0.06em] text-[var(--hp-eyebrow)] font-medium block mb-1">
                Starting from · Indicative minimum
              </span>
              <div className="font-secondary font-bold text-3xl sm:text-5xl text-[var(--hp-ink)] tracking-tight leading-none">
                {displayPrice}
              </div>
            </div>

            <div className="price-togger self-start sm:self-center" role="group" aria-label="Currency">
              <button
                type="button"
                onClick={() => setCurrency("NPR")}
                className={`price-toggler-btn ${!isUsd ? "active" : ""}`}
              >
                NPR
              </button>
              <button
                type="button"
                onClick={() => setCurrency("USD")}
                className={`price-toggler-btn ${isUsd ? "active" : ""}`}
              >
                USD
              </button>
            </div>
          </div>

          {/* 2-Column Feature Checklist with #F12602 checkmarks */}
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3.5 mb-8">
            {(activePlan?.features ?? []).map((f) => (
              <li key={f.label} className="flex items-start gap-2.5 text-sm">
                <span
                  className={`font-bold shrink-0 mt-0.5 ${
                    f.included ? "text-[#F12602]" : "text-[#919191]"
                  }`}
                >
                  {f.included ? "✓" : "–"}
                </span>
                <span
                  className={
                    f.included
                      ? "text-[var(--hp-ink)] font-medium"
                      : "text-[#919191]"
                  }
                >
                  {f.label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <Link
          href={`/contact?service=${encodeURIComponent(
            activePlan?.service_key || activePlan?.title || "",
          )}&currency=${currency}`}
          className="btn btn-outline w-full"
        >
          Start your project <span aria-hidden="true">↗</span>
        </Link>
      </div>

      {/* Right 40%: Discovery Call Card */}
      <div className="lg:col-span-5 hp-card p-7 sm:p-10 flex flex-col justify-between gap-6">
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold leading-tight mb-5">
            Schedule a{" "}
            <span className="hp-two-tone-muted">discovery call</span>
          </h3>

          {/* Nested Bordered Team Card */}
          <div className="rounded-xl border border-[var(--hp-border)] p-4 flex items-center gap-4 mb-6">
            <div className="size-12 rounded-xl bg-[#1B1717] text-white font-secondary font-bold flex items-center justify-center shrink-0">
              LL
            </div>
            <div>
              <p className="font-bold text-sm text-[var(--hp-ink)]">
                Levithon Labs Studio
              </p>
              <p className="text-xs text-[var(--hp-eyebrow)]">
                Janakpurdham, Nepal
              </p>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--hp-ink)] mt-1">
                <span className="size-2 rounded-full bg-[#22C55E]" aria-hidden="true" />
                Sun – Fri, 9:30 AM – 6:30 PM NPT
              </p>
            </div>
          </div>

          <ul className="space-y-3 text-sm text-[var(--hp-body)]">
            {[
              "Clear project scope & timeline estimate",
              "Transparent NPR or USD proposal",
              "Direct access to engineers & designers",
              "Custom quotes for AI, multimedia & strategy",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="text-[#F12602] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <Link href="/pricing" className="btn btn-outline w-full">
            Compare all plans <span aria-hidden="true">→</span>
          </Link>

          {/* Nested Copy-Email Box */}
          <div className="hp-soft-box p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="size-9 rounded-lg bg-[#F12602] text-white inline-flex items-center justify-center shrink-0 text-xs font-bold">
                ✉
              </span>
              <span className="text-sm font-semibold text-[var(--hp-ink)] truncate">
                {email}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white text-[#1B1717] border border-[var(--hp-border)] hover:border-[#F12602] hover:text-[#F12602] transition-colors shrink-0 cursor-pointer"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
