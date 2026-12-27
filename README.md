# PDFectly Website

Landing page for **PDFectly** — a fast, free PDF reader & editor for Windows.
Slogan: **DO PDFs. PERFECTLY.**

Planned home: https://pdfectly.chethana.dev (domain not bought yet — launch planned 2027).
This project is build-ready locally; nothing is deployed yet.

## Stack

- **Astro 7.5** (static output, one page)
- **Tailwind CSS 4.3** (via `@tailwindcss/vite`)
- **GSAP 3.15 + ScrollTrigger** — scroll reveals (transform/opacity only)
- **Lenis 1.3** — smooth scrolling, synced to GSAP's ticker
- **Inter / Inter Tight** variable fonts via Fontsource (self-hosted, no Google Fonts request)

Same stack family as the chethana.dev portfolio, so both sites are maintained the same way.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
```

## Build

```bash
npm run build      # outputs dist/ (static, ~0.7 MB total)
npm run preview    # preview the production build
```

## Deploy (when chethana.dev is bought)

Any static host works — Vercel, Cloudflare Pages or Netlify:

1. Point the host at this repo/folder, build command `npm run build`, output `dist`.
2. Add the custom domain `pdfectly.chethana.dev` in the host dashboard.
3. Add the DNS record the host gives you (usually a CNAME) at the domain registrar.
4. Submit `https://pdfectly.chethana.dev/sitemap.xml` in Google Search Console.

Canonical URL, Open Graph tags, JSON-LD, `robots.txt` and `sitemap.xml` already
point at `https://pdfectly.chethana.dev/`, so no code change is needed at launch.

## Notes

- Download buttons link to
  https://github.com/chethanavishmika/PDFectly-releases/releases/latest
  so they always serve the newest release. The page also fetches the latest
  release tag from the GitHub API to label the version, with a graceful
  fallback ("Free for Windows") if the request fails.
- Brand: green gradient `#2FD574 → #07984B`, logo `public/img/pdfectly-logo.svg`
  (final L3 logo — do not redesign).
- Contact: pdfectly@gmail.com · Creator: https://chethana.dev
- Respects `prefers-reduced-motion` (no smooth scroll / animations), fully
  responsive, no horizontal overflow on mobile.
