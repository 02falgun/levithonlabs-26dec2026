"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const SERVICE_OPTIONS = [
  "Static / Landing Website",
  "Business / Corporate Website",
  "E-commerce Website",
  "Custom-Coded Website",
  "Web Application / SaaS",
  "Software & App Development",
  "AI Research & Technology",
  "Multimedia Production",
  "Digital Marketing & Strategy",
];

const BUDGET_CHIPS = [
  "NPR 15k – 50k",
  "NPR 50k – 150k",
  "NPR 150k – 500k",
  "NPR 500k+ / Custom",
];

export default function ContactForm({
  directEmail,
  variant = "light",
}: {
  directEmail: string;
  variant?: "light" | "dark";
}) {
  const isDark = variant === "dark";
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [currency, setCurrency] = useState<"NPR" | "USD">("NPR");
  const [budget, setBudget] = useState(BUDGET_CHIPS[1]);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const spService = searchParams.get("service");
    const spCurrency = searchParams.get("currency");
    const spName = searchParams.get("name");
    const spEmail = searchParams.get("email");

    if (spService) {
      const match = SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === spService.toLowerCase(),
      );
      if (match) setService(match);
    }
    if (spCurrency && ["NPR", "USD"].includes(spCurrency.toUpperCase())) {
      setCurrency(spCurrency.toUpperCase() as "NPR" | "USD");
    }
    if (spName) setName(spName);
    if (spEmail) setEmail(spEmail);
  }, [searchParams]);

  function buildSummaryText() {
    return [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Company: ${company.trim() || "-"}`,
      `Phone: ${phone.trim() || "-"}`,
      `Service: ${service.trim() || "-"}`,
      `Currency: ${currency}`,
      `Budget: ${budget.trim() || "-"}`,
      "",
      "Project Requirements:",
      message.trim(),
    ].join("\n");
  }

  function buildMailtoHref() {
    const subject = `Project Inquiry: ${service.trim() || "General"} — ${name.trim()}`;
    return `mailto:${directEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildSummaryText())}`;
  }

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setPrepared(false);
    setCopied(false);
    setErrorMsg(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg(
        "Please complete your name, email address and project requirements.",
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    if (!consent) {
      setErrorMsg("Please agree to the privacy consent checkbox before sending.");
      return;
    }

    setPrepared(true);
    window.location.href = buildMailtoHref();
  }

  const inputCls = isDark ? "hp-dark-input" : "ll-input";
  const labelCls = isDark
    ? "block text-xs font-semibold uppercase tracking-[0.06em] text-[#E2E2E2] mb-2"
    : "block text-xs font-semibold uppercase tracking-[0.06em] text-[var(--hp-ink)] mb-2";

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`c-name-${variant}`} className={labelCls}>
            Full Name *
          </label>
          <input
            id={`c-name-${variant}`}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            required
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={`c-email-${variant}`} className={labelCls}>
            Email Address *
          </label>
          <input
            id={`c-email-${variant}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            required
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`c-phone-${variant}`} className={labelCls}>
            Phone Number
          </label>
          <input
            id={`c-phone-${variant}`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Optional"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={`c-company-${variant}`} className={labelCls}>
            Company
          </label>
          <input
            id={`c-company-${variant}`}
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional"
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor={`c-service-${variant}`} className={labelCls}>
            Service You Need
          </label>
          <select
            id={`c-service-${variant}`}
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={`${inputCls} ${isDark ? "bg-[#1D1D1D]" : ""}`}
          >
            <option value="">Select a service</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`c-currency-${variant}`} className={labelCls}>
            Currency
          </label>
          <select
            id={`c-currency-${variant}`}
            value={currency}
            onChange={(e) => setCurrency(e.target.value as "NPR" | "USD")}
            className={`${inputCls} ${isDark ? "bg-[#1D1D1D]" : ""}`}
          >
            <option value="NPR">NPR</option>
            <option value="USD">USD</option>
          </select>
        </div>
      </div>

      {/* Hapto Budget Radio Chips */}
      <div>
        <span className={labelCls}>Estimated Budget</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {BUDGET_CHIPS.map((chip) => {
            const active = budget === chip;
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setBudget(chip)}
                className={`px-3 py-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  active
                    ? "bg-[#F12602] border-[#F12602] text-white"
                    : isDark
                      ? "bg-transparent border-[#505050] text-[#E2E2E2] hover:border-[#F12602]"
                      : "bg-[var(--hp-soft)] border-[var(--hp-border)] text-[var(--hp-ink)] hover:border-[#F12602]"
                }`}
              >
                <span
                  className={`size-2 rounded-full ${
                    active ? "bg-white" : isDark ? "bg-[#505050]" : "bg-[#919191]"
                  }`}
                />
                <span className="truncate">{chip}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor={`c-message-${variant}`} className={labelCls}>
          Message *
        </label>
        <textarea
          id={`c-message-${variant}`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your project, goals and desired timeline..."
          rows={4}
          required
          className={`${inputCls} resize-y`}
        />
      </div>

      <label
        className={`flex items-start gap-3 text-sm cursor-pointer ${
          isDark ? "text-[#919191]" : "text-[var(--hp-body)]"
        }`}
      >
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
          className="mt-1 rounded border-[#505050] text-[#F12602] focus:ring-[#F12602]"
        />
        <span>
          I agree to Levithon Labs using these details to respond to my inquiry
          under the{" "}
          <Link href="/privacy-policy" className="text-[#F12602] hover:underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {prepared && (
        <div
          className={`rounded-xl border px-5 py-4 text-sm space-y-3 ${
            isDark
              ? "bg-[#261917] border-[#F12602]/40 text-[#E2E2E2]"
              : "bg-[#FFF3F0] border-[#F12602]/30 text-[#1B1717]"
          }`}
        >
          <p>
            Your email client should open with your draft addressed to{" "}
            <span className="font-semibold text-[#F12602]">{directEmail}</span>.
          </p>
          <div className="flex flex-wrap gap-2">
            <a href={buildMailtoHref()} className="btn btn-primary btn-sm">
              Open Email Draft ↗
            </a>
            <button
              type="button"
              onClick={handleCopySummary}
              className="btn btn-outline btn-sm"
            >
              {copied ? "Copied!" : "Copy Details"}
            </button>
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="rounded-lg bg-[#F12602]/10 border border-[#F12602]/40 px-4 py-3 text-[#F12602] text-sm">
          {errorMsg}
        </div>
      )}

      <button type="submit" className="btn btn-primary w-full py-4 text-base mt-1">
        Let&apos;s start the conversation <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
