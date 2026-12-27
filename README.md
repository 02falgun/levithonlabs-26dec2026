# Levithon Labs Website

Official static website for **Levithon Labs** (**Levithonlabs Innovation Private Limited**), a multidisciplinary technology lab and creative studio headquartered in Janakpurdham, Nepal.

- **Website:** https://www.levithonlabs.com/
- **Email:** info@levithonlabs.com
- **Phone:** +977 9824842510
- **Office:** 04, Sardanagar, Janakpurdham, Nepal
- **Working Hours:** Sunday to Friday, 9:30 AM to 6:30 PM (NPT)

> **Zero-backend static architecture:** There is no database, no Supabase, and no backend API server required. Portfolio entries live in `src/data/seedProjects.ts`, site copy lives in `src/content/`, and the `/contact` inquiry form composes a pre-filled email draft directly in the visitor's mail client.

---

## Technology Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Static Site Generation)
- **UI Library:** React 19 & TypeScript
- **Styling:** Tailwind CSS 4 with bright **Light mode (default)** & **Dark mode toggle**
- **Typography:** `Inter Tight` and `Urbanist` via `next/font/google`
- **Motion:** GSAP + ScrollTrigger & Lenis smooth scroll (respects `prefers-reduced-motion`)
- **Content:** Local Markdown frontmatter (`gray-matter` + `marked`) + static TypeScript portfolio data
- **Package Manager:** `pnpm` (`pnpm@11.9.0`)

---

## Routes

| Route | Description |
| --- | --- |
| `/` | Homepage (hero, services, featured portfolio, approach, story, capabilities, pricing preview, research, FAQ, CTA) |
| `/services` & `/services/[slug]` | Four service pillars: `software`, `ai`, `multimedia`, and `strategy` |
| `/portfolio` & `/portfolio/[single]` | Filterable & searchable static portfolio (`src/data/seedProjects.ts`) |
| `/case-study` & `/case-study/[single]` | Route aliases rendering the portfolio & project detail views |
| `/about`, `/features`, `/integrations`, `/pricing`, `/blog`, `/careers` | Agency pages & interactive NPR/USD pricing estimator |
| `/contact` | Client-side inquiry form composing a pre-filled `mailto:` draft with copy fallback |
| `/privacy-policy`, `/term-and-condition` | Legal pages |
| `/sitemap.xml`, `/robots.txt` | Generated SEO sitemap & crawler rules |

---

## Local Development

```bash
pnpm install
pnpm dev
```

Opens at **`http://localhost:3000`**.

No `.env` file is required.

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start Next.js dev server on port 3000 |
| `pnpm check` | Run strict TypeScript check (`tsc --noEmit`) |
| `pnpm build` | Build production static bundle |
| `pnpm start` | Serve the production build on port 3000 |
| `pnpm format` | Format `src/` with Prettier |
| `pnpm run security:secrets` | Scan workspace files for accidentally committed secrets |
| `pnpm run security:audit` | Audit production dependencies (`--audit-level=high`) |

---

## Updating Content

- **Portfolio projects:** Edit `src/data/seedProjects.ts`.
- **Homepage, About, Services, Pricing, Contact, FAQ & Legal copy:** Edit the Markdown files in `src/content/`.
- **Navigation, site metadata & company details:** Edit `src/config/config.json` and `src/config/menu.json`.
- **Colors & theme:** Edit `src/app/globals.css` and `src/styles/light-theme.css`.

---

## Security & Performance

- Strict security headers in `next.config.ts` (HSTS preload, CSP locked to `'self'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `COOP`, `CORP`, `Permissions-Policy`, `poweredByHeader: false`).
- Edge guard in `src/proxy.ts` blocks common exploit probe paths (`/.env`, `/.git`, `/wp-admin`, `*.php`, traversal) and forces HTTPS in production.
- All pages pre-render as static HTML with immutable 1-year caching for `/images/*`, allowing high concurrent traffic with zero database load.

---

## Third-Party Licenses & Attribution

- Visual design foundation adapted from the open-source **Automark** template by **Themefisher**, licensed under the **MIT License**.
- The original MIT license and copyright notice are retained in [LICENSE](LICENSE).
- All Levithon Labs brand assets, copy, project descriptions, and research references belong to **Levithonlabs Innovation Private Limited**.
