# Printing Hub Elegant

Next.js site for **Printing Hub** — premium custom printing and packaging.

## Commands

```bash
npm run dev    # development server (http://localhost:3000)
npm run build  # production build
npm run start  # serve production build
npm run lint   # ESLint
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` before production deploy. Optional: `NEXT_PUBLIC_GA_MEASUREMENT_ID` for analytics.

**Catalog images:** `public/catalog/` must be a real folder in git (not a symlink to another project). Vercel fails with *Cannot copy … to a subdirectory of itself* when `public/catalog` points at an absolute path on your machine. After updating assets in the legacy `printinghub` repo, refresh with:

```bash
./scripts/sync-catalog-from-hub.sh
```

`/contact` and `/contact-us` redirect to WhatsApp. The legacy `/product-detail` demo URL redirects to `/collections/cap`.

## Project structure

```
printinghubelegent/
├── design-reference/       # Static HTML mocks (not used at build/runtime)
├── public/                 # Static assets served at /
├── src/
│   ├── app/                # Next.js App Router routes & global styles
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── page.tsx        # /
│   │   ├── collections/[slug]/
│   │   ├── products/[handle]/
│   │   ├── services/
│   │   └── wedding-cards/
│   ├── components/
│   │   └── content/
│   │       └── HtmlPage.tsx   # Renders parsed page HTML + inline scripts
│   ├── content/
│   │   ├── pages/             # Page markup sources (*.html, *.meta.json, design-system.md)
│   │   └── partials/          # Nav fragments (sync via scripts/sync-primary-nav.py)
│   └── lib/
│       └── content/
│           ├── pages.ts       # Route slug → HTML filename map
│           ├── load.ts        # Read & parse page files from disk
│           ├── parse.ts       # Extract body, metadata, scripts
│           └── rewrite-links.ts  # Map legacy prototype hrefs to app routes
├── next.config.ts
└── package.json
```

`src/content/pages/product-detail.html` and `pen.html` are **layout shells** for dynamic product/collection pages (not public standalone routes).

## Adding or updating a page

1. Place or edit HTML under `src/content/pages/`.
2. Register the slug in `src/lib/content/pages.ts` (`PAGE_SOURCES`).
3. Add a route under `src/app/<slug>/page.tsx` that calls `loadPage("<slug>")` and renders `<HtmlPage />`.

Tailwind scans class names from `src/content/pages` via `@source` in `globals.css`.