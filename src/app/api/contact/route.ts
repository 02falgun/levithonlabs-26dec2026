import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16 * 1024; // 16 KB hard cap
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const IP_RATE_LIMIT_MAX = 5;
const EMAIL_RATE_LIMIT_MAX = 3;
const MIN_FORM_FILL_MS = 2500; // Reject instant automated bot submissions

function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp && /^[0-9a-fA-F.:]+$/.test(cfIp)) return cfIp;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim() ?? "";
    if (first && /^[0-9a-fA-F.:]+$/.test(first)) return first;
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp && /^[0-9a-fA-F.:]+$/.test(realIp)) return realIp;

  return "unknown";
}

interface InquiryPayload {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  service?: string;
  currency?: string;
  budget?: string;
  message?: string;
  consent?: boolean;
  website?: string; // honeypot
  formStartedAt?: number; // timing check
  turnstileToken?: string; // optional Cloudflare Turnstile token
}

function cleanText(value: unknown, maxLength: number): string {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

function isSameOriginOrAbsent(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const reqUrl = new URL(request.url);
    const originUrl = new URL(origin);
    return originUrl.host === reqUrl.host;
  } catch {
    return false;
  }
}

async function verifyTurnstileToken(
  token: string,
  remoteIp: string,
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return true;
  if (!token) return false;

  try {
    const formData = new URLSearchParams();
    formData.set("secret", secret);
    formData.set("response", token);
    if (remoteIp !== "unknown") formData.set("remoteip", remoteIp);

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
        signal: AbortSignal.timeout(8000),
      },
    );

    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

function rateLimitHeaders(limit: number, remaining: number, retryAfter?: number) {
  const headers: Record<string, string> = {
    "X-RateLimit-Limit": String(limit),
    "X-RateLimit-Remaining": String(remaining),
    "Cache-Control": "no-store",
  };
  if (retryAfter !== undefined) {
    headers["Retry-After"] = String(retryAfter);
  }
  return headers;
}

export async function POST(request: Request) {
  if (!isSameOriginOrAbsent(request)) {
    return NextResponse.json(
      { success: false, error: "Forbidden request origin." },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { success: false, error: "Content-Type must be application/json." },
      { status: 415, headers: { "Cache-Control": "no-store" } },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { success: false, error: "Request payload is too large." },
      { status: 413, headers: { "Cache-Control": "no-store" } },
    );
  }

  const ip = getClientIp(request);
  const ipLimit = await checkRateLimit(
    `contact:ip:${ip}`,
    IP_RATE_LIMIT_MAX,
    RATE_LIMIT_WINDOW_MS,
  );
  if (!ipLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        error:
          "Too many inquiry attempts. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: rateLimitHeaders(
          ipLimit.limit,
          ipLimit.remaining,
          ipLimit.retryAfterSec,
        ),
      },
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request payload." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (rawText.length > MAX_BODY_BYTES) {
    return NextResponse.json(
      { success: false, error: "Request payload is too large." },
      { status: 413, headers: { "Cache-Control": "no-store" } },
    );
  }

  let body: InquiryPayload;
  try {
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid JSON payload." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  // Bot trap 1: Honeypot field filled
  if (body.website && String(body.website).trim().length > 0) {
    return NextResponse.json(
      { success: true },
      {
        status: 200,
        headers: rateLimitHeaders(ipLimit.limit, ipLimit.remaining),
      },
    );
  }

  // Bot trap 2: Submission completed faster than humanly plausible
  if (
    typeof body.formStartedAt === "number" &&
    Number.isFinite(body.formStartedAt) &&
    Date.now() - body.formStartedAt < MIN_FORM_FILL_MS
  ) {
    return NextResponse.json(
      { success: true },
      {
        status: 200,
        headers: rateLimitHeaders(ipLimit.limit, ipLimit.remaining),
      },
    );
  }

  // Bot trap 3: Optional Cloudflare Turnstile verification
  if (process.env.TURNSTILE_SECRET_KEY) {
    const token =
      typeof body.turnstileToken === "string" ? body.turnstileToken.trim() : "";
    const ok = await verifyTurnstileToken(token, ip);
    if (!ok) {
      return NextResponse.json(
        {
          success: false,
          error: "Bot verification failed. Please complete the check and retry.",
        },
        {
          status: 403,
          headers: rateLimitHeaders(ipLimit.limit, ipLimit.remaining),
        },
      );
    }
  }

  const name = cleanText(body.name, 120);
  const email = cleanText(body.email, 180).toLowerCase();
  const company = cleanText(body.company, 160);
  const phone = cleanText(body.phone, 40);
  const service = cleanText(body.service, 100);
  const currency = body.currency === "USD" ? "USD" : "NPR";
  const budget = cleanText(body.budget, 100);
  const message = cleanText(body.message, 4000);

  if (!name || !email || !message) {
    return NextResponse.json(
      {
        success: false,
        error: "Name, email address and project requirements are required.",
      },
      {
        status: 400,
        headers: rateLimitHeaders(ipLimit.limit, ipLimit.remaining),
      },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { success: false, error: "Please enter a valid email address." },
      {
        status: 400,
        headers: rateLimitHeaders(ipLimit.limit, ipLimit.remaining),
      },
    );
  }

  if (!body.consent) {
    return NextResponse.json(
      {
        success: false,
        error: "Privacy consent is required to submit an inquiry.",
      },
      {
        status: 400,
        headers: rateLimitHeaders(ipLimit.limit, ipLimit.remaining),
      },
    );
  }

  // Secondary per-email rate limit to blunt distributed spam campaigns
  const emailLimit = await checkRateLimit(
    `contact:email:${email}`,
    EMAIL_RATE_LIMIT_MAX,
    RATE_LIMIT_WINDOW_MS,
  );
  if (!emailLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        error:
          "Too many inquiries from this email address. Please wait a few minutes.",
      },
      {
        status: 429,
        headers: rateLimitHeaders(
          emailLimit.limit,
          emailLimit.remaining,
          emailLimit.retryAfterSec,
        ),
      },
    );
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL;
  const CONTACT_TO_EMAIL =
    process.env.CONTACT_TO_EMAIL || "info@levithonlabs.com";
  const CONTACT_WEBHOOK_URL = process.env.CONTACT_WEBHOOK_URL;

  const formattedText = [
    "New Levithon Labs Project Inquiry",
    "----------------------------------",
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

  const okHeaders = rateLimitHeaders(ipLimit.limit, ipLimit.remaining);

  if (RESEND_API_KEY && CONTACT_FROM_EMAIL) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: CONTACT_FROM_EMAIL,
          to: [CONTACT_TO_EMAIL],
          reply_to: email,
          subject: `Project Inquiry: ${service || "General"} — ${name}`,
          text: formattedText,
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!resendRes.ok) {
        console.error("Resend delivery failed:", resendRes.status);
        return NextResponse.json(
          {
            success: false,
            error:
              "Automated delivery failed. Please email us directly at info@levithonlabs.com.",
          },
          { status: 502, headers: okHeaders },
        );
      }

      return NextResponse.json({ success: true }, { status: 200, headers: okHeaders });
    } catch (err) {
      console.error("Resend error:", err);
      return NextResponse.json(
        {
          success: false,
          error:
            "Automated delivery failed. Please email us directly at info@levithonlabs.com.",
        },
        { status: 502, headers: okHeaders },
      );
    }
  }

  if (CONTACT_WEBHOOK_URL && /^https:\/\//i.test(CONTACT_WEBHOOK_URL)) {
    try {
      const webhookRes = await fetch(CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "levithonlabs.com",
          name,
          email,
          company,
          phone,
          service,
          currency,
          budget,
          message,
          submitted_at: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Automated delivery failed. Please email us directly at info@levithonlabs.com.",
          },
          { status: 502, headers: okHeaders },
        );
      }

      return NextResponse.json({ success: true }, { status: 200, headers: okHeaders });
    } catch (err) {
      console.error("Webhook delivery error:", err);
      return NextResponse.json(
        {
          success: false,
          error:
            "Automated delivery failed. Please email us directly at info@levithonlabs.com.",
        },
        { status: 502, headers: okHeaders },
      );
    }
  }

  return NextResponse.json(
    {
      success: false,
      configured: false,
      error:
        "Direct form delivery is not configured yet. Please send your inquiry directly to info@levithonlabs.com using the pre-filled email button below.",
    },
    { status: 503, headers: okHeaders },
  );
}
