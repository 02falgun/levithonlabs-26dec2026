# Levithon Labs Website (`levithonlabs-26dec2026`)

Official website for **Levithon Labs** (**Levithonlabs Innovation Private Limited**), a multidisciplinary technology lab and creative studio headquartered in Janakpurdham, Nepal.

- **Website:** https://www.levithonlabs.com/
- **Email:** info@levithonlabs.com
- **Phone:** +977 9824842510
- **Office:** 04, Sardanagar, Janakpurdham, Nepal
- **Working Hours:** Sunday to Friday, 9:30 AM to 6:30 PM (NPT)

---

## Features & Routes

| Route | Rendering | Description |
| --- | --- | --- |
| `/` | ISR (`60s`) | Homepage with hero showcase, services overview, featured portfolio, process, story, tech stack, pricing preview, testimonials, FAQ & CTA |
| `/services` & `/services/[slug]` | Static / SSG | Four core pillars: `software`, `ai`, `multimedia`, and `strategy` |
| `/portfolio` & `/portfolio/[single]` | ISR (`60s`) / SSG | Filterable & searchable portfolio backed by Supabase (read-only RLS) with verified seed fallback |
| `/case-study` & `/case-study/[single]` | ISR (`60s`) / SSG | Case study views for published projects |
| `/about`, `/features`, `/integrations`, `/pricing`, `/blog`, `/careers` | Static | Agency overview, capabilities, technologies, pricing calculator (NPR/USD), insights & careers |
| `/contact` | Static | Project inquiry form with validation, honeypot, timing check, optional Turnstile & `mailto:` fallback |
| `/privacy-policy`, `/term-and-condition` | Static | Legal pages |
| `/sitemap.xml`, `/robots.txt` | ISR (`1h`) / Static | SEO sitemap (includes published portfolio slugs) & crawler rules |
| `POST /api/contact` | Dynamic | Hardened inquiry submission endpoint (Resend or HTTPS webhook delivery) |

> **Note:** There is no `/console` or admin UI in this repository. Portfolio entries are managed directly in the **Supabase Table Editor / SQL Editor** or in `src/data/seedProjects.ts`.

---

## Technology Stack

- **Framework:** Next.js 16.5 (App Router, Turbopack, Static Generation + SSG + ISR)
- **UI Library:** React 19 & TypeScript (strict)
- **Styling:** Tailwind CSS 4 (`@tailwindcss/postcss`) with **Dark / Light theme toggle** (`src/config/theme.json` & `src/styles/light-theme.css`)
- **Typography:** `Inter Tight` and `Urbanist` via `next/font/google` (`display: "swap"`)
- **Animations:** Lazy-loaded GSAP + ScrollTrigger, Lenis smooth scroll, and visibility-/viewport-aware particle canvas
- **Content:** Markdown frontmatter parsed server-side with in-memory caching (`gray-matter` + `marked`)
- **Portfolio Data:** Supabase (read-only anonymous reads protected by Row Level Security), with verified fallback data in `src/data/seedProjects.ts`
- **Package Manager:** `pnpm` (`pnpm@11.9.0`)

---

## Project Structure

```text
.
├── .github/
│   ├── dependabot.yml              # Weekly npm & GitHub Actions update PRs
│   └── workflows/ci.yml            # Secret scan, audits, typecheck & build CI
├── docs/
│   └── DEPLOYMENT.md               # Deployment, security & account hardening guide
├── public/images/                  # Brand SVGs, icons & OG image
├── scripts/
│   ├── securityCheck.mjs           # Exposed secret & privileged NEXT_PUBLIC_ scanner
│   └── themeGenerator.js           # Generates CSS variables from src/config/theme.json
├── src/
│   ├── app/
│   │   ├── (site)/                 # All public pages (marketing, services, portfolio, legal)
│   │   ├── api/contact/route.ts    # Hardened contact form API handler
│   │   ├── layout.tsx              # Root layout, fonts, metadata & theme init
│   │   ├── robots.ts               # robots.txt generator
│   │   └── sitemap.ts              # Dynamic sitemap.xml (includes published projects)
│   ├── components/
│   │   ├── portfolio/              # PortfolioBrowser (client) + Server Card/Detail views
│   │   ├── site/                   # Reusable page sections & ContactForm
│   │   ├── Header.tsx / Footer.tsx
│   │   ├── SiteEffects.tsx         # Idle/on-demand lazy loader for Lenis, GSAP & canvas
│   │   └── ThemeToggle.tsx
│   ├── config/                     # company.json, config.json, menu.json, theme.json
│   ├── content/                    # Markdown content files for site sections & pages
│   ├── data/seedProjects.ts        # Verified fallback portfolio projects
│   ├── lib/
│   │   ├── content.ts              # Cached markdown reader
│   │   ├── projects.ts             # Request-memoized portfolio queries
│   │   ├── rateLimit.ts            # Upstash Redis + bounded in-memory sliding-window limiter
│   │   ├── supabase.ts             # Stateless read-only Supabase client
│   │   └── utils.ts                # Zero-dependency URL sanitization & text helpers
│   ├── proxy.ts                    # Edge request guard (HTTPS redirect, probe blocking, method checks)
│   ├── styles/                     # Tailwind 4 & generated theme CSS
│   └── types/index.ts
├── supabase/
│   ├── migrations/001_init_portfolio.sql  # Read-only public RLS schema for projects & media
│   └── seed.sql                           # Initial portfolio seed SQL
├── next.config.ts                  # Security headers, CSP, image optimization & cache rules
└── pnpm-workspace.yaml             # pnpm build allowlist & patched security overrides
```

---

## Security Architecture

### Implemented in Repository
- **HTTPS & Security Headers** (`next.config.ts`, `src/proxy.ts`):
  - `Strict-Transport-Security` (2 years, `includeSubDomains; preload`)
  - Strict `Content-Security-Policy` (Turnstile domains added only when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is configured)
  - `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`
  - `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy` (`same-origin` globally, `cross-origin` for `/images/*`), `X-Permitted-Cross-Domain-Policies: none`, `X-DNS-Prefetch-Control: off`
  - `Permissions-Policy` (`camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()`)
  - `poweredByHeader: false` and production HTTP → HTTPS `308` redirect
- **App-Layer Edge Request Guards** (`src/proxy.ts`):
  - Blocks common scanner/exploit probe paths (`/.env`, `/.git`, `/wp-admin`, `*.php`, path traversal) with `403`
  - Rejects oversized query strings (`> 2048` chars) with `414`
  - Restricts `/api/contact` strictly to `POST` (`405 Method Not Allowed` with `Allow: POST`)
- **Rate Limiting & Bot Protection** (`src/lib/rateLimit.ts`, `src/app/api/contact/route.ts`, `src/components/site/ContactForm.tsx`):
  - Per-IP (`5 / 10 min`) and per-email (`3 / 10 min`) rate limits returning `X-RateLimit-Limit`, `X-RateLimit-Remaining`, and `Retry-After`
  - Optional distributed **Upstash Redis** REST backend with bounded in-memory sliding-window fallback and stale-key pruning
  - Same-origin validation (`403`), `Content-Type: application/json` enforcement (`415`), `16 KB` body limit (`413`), field length & control-char sanitization, and `8s` outbound timeouts
  - Off-screen honeypot field, `2.5s` submission timing trap, and optional **Cloudflare Turnstile** server-side verification
- **No Exposed Secrets** (`scripts/securityCheck.mjs`, `.gitignore`):
  - `.env`, `.env.*` (except `.env.example`), `*.pem`, and `*.key` are gitignored
  - `pnpm run security:secrets` scans source files for private keys, API tokens, JWTs, webhooks, and privileged `NEXT_PUBLIC_` variables
- **Dependency Scanning & Automated Updates** (`pnpm-workspace.yaml`, `.github/workflows/ci.yml`, `.github/dependabot.yml`):
  - Transitive vulnerabilities patched via `overrides` (**0 known production vulnerabilities** via `pnpm audit --prod`)
  - GitHub Actions runs secret scanning, `pnpm audit --prod --audit-level=high`, advisory critical audit, `tsc --noEmit`, and `pnpm build` on every push, PR, and weekly cron
  - Dependabot checks npm & GitHub Actions dependencies weekly

### Required Account-Level Setup (External)
1. **WAF & DDoS Protection:** Enable **Vercel Firewall / Attack Challenge Mode** (and a platform rate-limit rule on `POST /api/contact`) or proxy DNS through **Cloudflare** with WAF Managed Rules and Bot Fight Mode.
2. **MFA:** Enforce 2FA/MFA (passkeys or hardware keys recommended) on **GitHub**, **Vercel**, **Supabase**, **DNS registrar**, and **Resend**.
3. **Protected Deployments:** Enable GitHub branch protection on `main` requiring pull requests and the `Security, Typecheck & Build` CI check; enable Vercel **Deployment Protection** for preview deployments.

---

## Performance Architecture

- **Static HTML Generation & ISR:** Marketing pages prerender as static HTML (`○`); `/`, `/portfolio`, `/case-study`, and detail routes (`/portfolio/[single]`, `/case-study/[single]`, `/services/[slug]`) use `generateStaticParams` + ISR (`revalidate = 60`), generating **31/31 static/SSG/ISR routes** at build time.
- **CDN & Browser Caching:** `public, max-age=31536000, immutable` on `/images/*`, `public, max-age=3600, stale-while-revalidate=86400` on `/robots.txt` and `/sitemap.xml`, and `no-store` on `/api/*`.
- **Optimized Images & Fonts:** Next.js image optimization enabled (`avif`/`webp`, 30-day cache TTL, `dangerouslyAllowSVG: false`, Supabase Storage `remotePatterns`); explicit dimensions, `decoding="async"`, `loading="lazy"` below the fold, and `fetchPriority="high"` for header/hero assets. Fonts load via `next/font/google` with `display: "swap"`.
- **Minimal JavaScript:** `ProjectCardView` and `ProjectDetailContent` render as Server Components; `sanitizeUrl` and `splitParagraphs` live in zero-dependency `src/lib/utils.ts` so `@supabase/supabase-js` is never shipped to the browser.
- **Lazy Loading & Compression:** `lenis` loads dynamically on idle; `gsap` + `ScrollTrigger` load dynamically only on pages containing `[data-gsap-video-showcase]`; particle canvases pause when off-screen or tab-hidden and honor `prefers-reduced-motion`; `compress: true` enables gzip (with Brotli handled by Vercel/CDNs).

---

## Local Development

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Opens at **`http://localhost:3000`**.

### Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Generate theme CSS and start Next.js dev server on port 3000 |
| `pnpm check` | Run strict TypeScript check (`tsc --noEmit`) |
| `pnpm build` | Generate theme CSS and build production bundle |
| `pnpm start` | Serve the production build on port 3000 |
| `pnpm format` | Format `src/` with Prettier |
| `pnpm run security:secrets` | Scan workspace files for exposed secrets or privileged `NEXT_PUBLIC_` keys |
| `pnpm run security:audit` | Audit production dependencies (`--audit-level=high`) |

---

## Environment Variables

All environment variables are optional for local development (portfolio falls back to `src/data/seedProjects.ts`, contact form shows a pre-filled `mailto:` button, and rate limiting uses an in-memory store).

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase project URL for live portfolio data |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Supabase public `anon` key (read-only via RLS) |
| `RESEND_API_KEY` | Server | Resend API key for `/api/contact` email delivery |
| `CONTACT_FROM_EMAIL` | Server | Verified sender address when using Resend |
| `CONTACT_TO_EMAIL` | Server | Destination inbox (defaults to `info@levithonlabs.com`) |
| `CONTACT_WEBHOOK_URL` | Server | Alternative HTTPS webhook URL for project inquiries |
| `UPSTASH_REDIS_REST_URL` | Server | Upstash Redis REST URL for distributed rate limiting |
| `UPSTASH_REDIS_REST_TOKEN` | Server | Upstash Redis REST token |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public | Optional Cloudflare Turnstile site key for `/contact` |
| `TURNSTILE_SECRET_KEY` | Server | Optional Cloudflare Turnstile secret key |

> **Security Warning:** Never prefix `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, or `UPSTASH_REDIS_REST_TOKEN` with `NEXT_PUBLIC_`.

---

## Managing Portfolio Data (Supabase)

1. Create a project in [Supabase](https://supabase.com/).
2. Run [supabase/migrations/001_init_portfolio.sql](supabase/migrations/001_init_portfolio.sql) followed by [supabase/seed.sql](supabase/seed.sql) in the SQL Editor.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env` locally and to Vercel Project Settings.
4. Keep **Row Level Security** enabled so anonymous visitors can only read rows where `status = 'published'`.
5. Updates appear on the live site within ~60 seconds via ISR (`revalidate = 60`).

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for the complete Vercel deployment and hardening checklist.

---

## Third-Party Licenses & Attribution

- The visual design foundation is adapted from the open-source **Automark** template by **Themefisher**, licensed under the **MIT License**.
- The original MIT license and copyright notice are retained in [LICENSE](LICENSE).
- All Levithon Labs brand assets, written copy, project descriptions, and research references belong to **Levithonlabs Innovation Private Limited** and their respective owners.
