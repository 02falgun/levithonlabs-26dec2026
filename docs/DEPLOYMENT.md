# Levithon Labs Website — Setup, Security & Vercel Deployment Guide

## 1. Local Development

```bash
pnpm install
cp .env.example .env
pnpm dev
# Opens at http://localhost:3000
```

## 2. Managing Portfolio Projects (Supabase)

Portfolio projects can be managed directly in **Supabase Table Editor** (or via `src/data/seedProjects.ts` when Supabase is not configured):

1. Create a project in [Supabase](https://supabase.com/).
2. Run `supabase/migrations/001_init_portfolio.sql` and `supabase/seed.sql` in the SQL Editor.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env` (local) and Vercel Project Settings.
4. Keep **Row Level Security** enabled so anonymous visitors can only read rows where `status = 'published'`.
5. Changes published in Supabase appear on the live site within ~60 seconds via Next.js ISR (`revalidate = 60`), keeping database load minimal under traffic spikes.

## 3. Contact Form Delivery (Optional)

If no provider is configured, `/api/contact` returns HTTP `503` and displays a pre-filled `mailto:info@levithonlabs.com` button.

Configure **either**:
- **Resend**: `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`
- **Webhook**: `CONTACT_WEBHOOK_URL`

## 4. Security Checklist

### Implemented in this repository
- **HTTPS & Security Headers** ([next.config.ts](../next.config.ts), [src/proxy.ts](../src/proxy.ts)): HSTS (preload), CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `COOP`, `CORP`, `X-Permitted-Cross-Domain-Policies`, `X-DNS-Prefetch-Control`, `Permissions-Policy`, `poweredByHeader: false`, and production HTTP → HTTPS `308` redirect.
- **Edge Request Guards** ([src/proxy.ts](../src/proxy.ts)): Blocks common scanner/exploit probe paths (`/.env`, `/.git`, `/wp-admin`, `*.php`, path traversal), enforces allowed HTTP methods on `/api/contact` (`405`), and rejects oversized query strings (`414`).
- **Rate Limiting & Bot Protection** ([src/lib/rateLimit.ts](../src/lib/rateLimit.ts), [src/app/api/contact/route.ts](../src/app/api/contact/route.ts), [src/components/site/ContactForm.tsx](../src/components/site/ContactForm.tsx)): Per-IP (`5 / 10 min`) and per-email (`3 / 10 min`) rate limiting with optional **Upstash Redis** (`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`) and bounded in-memory fallback, same-origin check, `Content-Type` validation (`415`), `16 KB` body cap (`413`), off-screen honeypot, submission timing trap, and optional **Cloudflare Turnstile** (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`).
- **No Exposed Secrets** ([scripts/securityCheck.mjs](../scripts/securityCheck.mjs), `.gitignore`): Ignores `.env*`, `*.pem`, and `*.key`; run `pnpm run security:secrets` locally and automatically in CI.
- **Dependency Scanning** ([.github/workflows/ci.yml](../.github/workflows/ci.yml), [.github/dependabot.yml](../.github/dependabot.yml)): Automated weekly Dependabot updates, patched `overrides` in `pnpm-workspace.yaml`, and CI gates running `pnpm audit --prod --audit-level=high` + `pnpm audit --audit-level=critical`.

### Required account-level setup (cannot be configured in code)
1. **WAF & DDoS Protection:** Enable **Vercel Firewall / Attack Challenge Mode** (and a platform rate-limit rule on `POST /api/contact`), or proxy DNS through **Cloudflare** with WAF Managed Rules and Bot Fight Mode enabled.
2. **MFA on All Provider Accounts:** Enforce 2FA/MFA (prefer hardware security keys / passkeys) on **GitHub**, **Vercel**, **Supabase**, **DNS registrar**, and **Resend**.
3. **Protected Deployments:**
   - In **GitHub → Settings → Branches**, protect `main`: require pull requests, block force-pushes, and require the `Security, Typecheck & Build` CI status check from `.github/workflows/ci.yml`.
   - In **Vercel → Project Settings → Deployment Protection**, enable **Vercel Authentication** on Preview deployments and limit Production deploys strictly to `main`.
   - Never expose `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, or `UPSTASH_REDIS_REST_TOKEN` with the `NEXT_PUBLIC_` prefix.

## 5. Performance Architecture

- **Static HTML Generation & ISR:** Marketing routes prerender as static HTML; `/`, `/portfolio`, `/portfolio/[single]`, `/case-study`, and `/case-study/[single]` use `generateStaticParams` + ISR (`revalidate = 60`).
- **CDN & Browser Caching:** Immutable 1-year caching for `/images/*`, 1-hour + `stale-while-revalidate` caching for `/robots.txt` and `/sitemap.xml`, and `no-store` for `/api/*`.
- **Optimized Images & Fonts:** Next.js image optimization (`avif`/`webp`, 30-day cache TTL, SVG execution disabled), explicit dimensions + `loading="lazy"` + `decoding="async"` on images, and `next/font/google` (`Inter Tight`, `Urbanist`) with `display: "swap"`.
- **Minimal JavaScript:** `ProjectCardView` and `ProjectDetailContent` render as Server Components; `sanitizeUrl`/`splitParagraphs` live in zero-dependency `src/lib/utils.ts` so `@supabase/supabase-js` is never bundled to the browser.
- **Lazy Loading & Compression:** `gsap`, `ScrollTrigger`, and `lenis` load dynamically on idle (and GSAP only when showcase elements exist on the page); `compress: true` enables gzip (with Brotli automatically handled by Vercel/CDNs).
