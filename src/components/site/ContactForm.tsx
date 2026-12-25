"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: "light" | "dark" | "auto";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        },
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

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
  "AI Research / Multimedia / Strategy",
];

export default function ContactForm({ directEmail }: { directEmail: string }) {
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [currency, setCurrency] = useState<"NPR" | "USD">("NPR");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [turnstileToken, setTurnstileToken] = useState("");
  const formStartedAtRef = useRef<number>(0);
  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | undefined>(undefined);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showMailto, setShowMailto] = useState(false);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !turnstileRef.current) return;

    const mountWidget = () => {
      if (!window.turnstile || !turnstileRef.current || turnstileWidgetIdRef.current) {
        return;
      }
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: "auto",
        callback: (token) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      });
    };

    if (window.turnstile) {
      mountWidget();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-turnstile="true"]',
    );
    if (existing) {
      existing.addEventListener("load", mountWidget);
      return () => existing.removeEventListener("load", mountWidget);
    }

    const script = document.createElement("script");
    script.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.dataset.turnstile = "true";
    script.addEventListener("load", mountWidget);
    document.head.appendChild(script);

    return () => {
      script.removeEventListener("load", mountWidget);
    };
  }, []);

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

  function buildMailtoHref() {
    const subject = `Project Inquiry: ${service || "General"} — ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || "-"}`,
      `Phone: ${phone || "-"}`,
      `Service: ${service || "-"}`,
      `Currency: ${currency}`,
      `Budget: ${budget || "-"}`,
      "",
      "Project Requirements:",
      message,
    ].join("\n");
    return `mailto:${directEmail}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setSuccess(false);
    setErrorMsg(null);
    setShowMailto(false);

    if (!consent) {
      setErrorMsg("Please agree to the privacy consent checkbox before sending.");
      return;
    }
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg(
        "Please complete your name, email address and project requirements.",
      );
      return;
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setErrorMsg("Please complete the verification check before sending.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          phone: phone.trim(),
          service: service.trim(),
          currency,
          budget: budget.trim(),
          message: message.trim(),
          consent,
          website,
          formStartedAt: formStartedAtRef.current,
          turnstileToken,
        }),
      });
      const json = await res.json().catch(() => ({}));

      if (res.ok && json.success) {
        setSuccess(true);
        setName("");
        setEmail("");
        setCompany("");
        setPhone("");
        setService("");
        setBudget("");
        setMessage("");
        setConsent(false);
        setTurnstileToken("");
        formStartedAtRef.current = Date.now();
        if (window.turnstile && turnstileWidgetIdRef.current) {
          window.turnstile.reset(turnstileWidgetIdRef.current);
        }
      } else {
        setErrorMsg(
          json.error || "Unable to deliver your inquiry automatically right now.",
        );
        setShowMailto(true);
      }
    } catch {
      setErrorMsg(
        "Network error while submitting. You can email us directly below.",
      );
      setShowMailto(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 relative">
      {/* Off-screen honeypot trap (harder for bots to detect than display:none) */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden"
      >
        <label htmlFor="c-website">Leave this field empty</label>
        <input
          id="c-website"
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="c-name"
            className="block text-sm font-medium text-white mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="c-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            maxLength={120}
            required
            className="w-full rounded-xl bg-white/5 px-4 py-3.5 border border-border text-white placeholder:text-text-dark focus:border-primary focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label
            htmlFor="c-email"
            className="block text-sm font-medium text-white mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="c-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            maxLength={180}
            required
            className="w-full rounded-xl bg-white/5 px-4 py-3.5 border border-border text-white placeholder:text-text-dark focus:border-primary focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="c-company"
            className="block text-sm font-medium text-white mb-1.5"
          >
            Company / Organization
          </label>
          <input
            id="c-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional"
            maxLength={160}
            className="w-full rounded-xl bg-white/5 px-4 py-3.5 border border-border text-white placeholder:text-text-dark focus:border-primary focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label
            htmlFor="c-phone"
            className="block text-sm font-medium text-white mb-1.5"
          >
            Phone Number
          </label>
          <input
            id="c-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Optional"
            maxLength={40}
            className="w-full rounded-xl bg-white/5 px-4 py-3.5 border border-border text-white placeholder:text-text-dark focus:border-primary focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <label
            htmlFor="c-service"
            className="block text-sm font-medium text-white mb-1.5"
          >
            Required Service
          </label>
          <select
            id="c-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl bg-body px-4 py-3.5 border border-border text-white focus:border-primary focus:outline-none transition-colors"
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
          <label
            htmlFor="c-currency"
            className="block text-sm font-medium text-white mb-1.5"
          >
            Preferred Currency
          </label>
          <select
            id="c-currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as "NPR" | "USD")}
            className="w-full rounded-xl bg-body px-4 py-3.5 border border-border text-white focus:border-primary focus:outline-none transition-colors"
          >
            <option value="NPR">NPR</option>
            <option value="USD">USD</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="c-budget"
          className="block text-sm font-medium text-white mb-1.5"
        >
          Estimated Budget
        </label>
        <input
          id="c-budget"
          type="text"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          placeholder="e.g., NPR 50,000 – 150,000 or USD 500 – 2,000"
          maxLength={100}
          className="w-full rounded-xl bg-white/5 px-4 py-3.5 border border-border text-white placeholder:text-text-dark focus:border-primary focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor="c-message"
          className="block text-sm font-medium text-white mb-1.5"
        >
          Project Requirements *
        </label>
        <textarea
          id="c-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Briefly describe your goals, deliverables and desired timeline..."
          rows={4}
          maxLength={4000}
          required
          className="w-full rounded-xl bg-white/5 px-4 py-3.5 border border-border text-white placeholder:text-text-dark focus:border-primary focus:outline-none transition-colors resize-y"
        />
      </div>

      {TURNSTILE_SITE_KEY && <div ref={turnstileRef} className="min-h-[65px]" />}

      <label className="flex items-start gap-3 text-sm text-text-dark cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
          className="mt-1 rounded border-border bg-body text-primary focus:ring-primary"
        />
        <span>
          I consent to Levithon Labs using these details to respond to my
          inquiry in accordance with the{" "}
          <Link href="/privacy-policy" className="text-primary hover:underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {success && (
        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-5 py-4 text-emerald-300 text-sm">
          Your project inquiry has been sent. Our team will respond during
          working hours.
        </div>
      )}

      {errorMsg && (
        <div className="rounded-xl bg-secondary/10 border border-secondary/30 px-5 py-4 text-secondary text-sm space-y-3">
          <p>{errorMsg}</p>
          {showMailto && (
            <a href={buildMailtoHref()} className="btn btn-outline btn-sm">
              Open Pre-filled Email to {directEmail} →
            </a>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary w-full py-4 text-base font-medium transition-opacity disabled:opacity-60 disabled:cursor-not-allowed mt-2"
      >
        {loading ? "Sending…" : "Send Project Inquiry"}
      </button>
    </form>
  );
}
