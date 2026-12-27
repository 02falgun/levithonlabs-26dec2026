# Levithon Labs Website — Deployment Guide

This is a **static Next.js 16 website** with **no database, no Supabase, and no backend API required**.

## 1. Local Development

```bash
pnpm install
pnpm dev
# Opens at http://localhost:3000
```

## 2. Production Build & Verification

```bash
pnpm check
pnpm build
pnpm run security:secrets
pnpm run security:audit
```

## 3. Deploy to Vercel

1. Push the repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects **Next.js** and uses `pnpm install` / `pnpm build`.
4. **No environment variables are required.**

## 4. Security Checklist

- **Headers & CSP:** Configured in `next.config.ts` (HSTS preload, CSP locked to `'self'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `COOP`, `CORP`, `Permissions-Policy`).
- **Edge Probe Guards:** Configured in `src/proxy.ts` (HTTPS redirect in production, oversized query rejection, scanner path blocking).
- **Zero Backend Surface:** No database credentials, no API keys, and no server-side form endpoint to abuse or DDoS.
- **Recommended External Settings:** Enable MFA on GitHub/Vercel/DNS, branch protection on `main`, and Vercel Firewall / Cloudflare proxy if desired.
