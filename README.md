# AranTech website

Marketing site for AranTech: AI process automation, CRMs, ERPs, AI websites and AI video.

Built with [Astro](https://astro.build) as a fully static site. No UI framework, hand-written CSS, and a few small scripts.

## Before you launch

Open `src/config.ts` and set:

| Setting | What it does |
| --- | --- |
| `url` | Your real domain. Used for canonical links, the sitemap, robots.txt and social cards. |
| `email` | Shown across the site and used by the contact form. |
| `social` | LinkedIn, Instagram, X and YouTube links. Empty ones are hidden. |

Also check the statements in `src/data/studio.ts` (process, principles, FAQs) and the contact page's "What happens next" list. They describe how you work, such as fixed-price pilots, replying within a working day and clients owning the code. Edit anything you don't want to commit to.

## Commands

```bash
npm install
npm run dev       # local dev server at http://localhost:4321
npm run build     # static build into dist/
npm run preview   # serve the build locally
npm run check     # type-check
```

## Editing content

Nearly all copy lives in plain TypeScript data files:

- `src/data/services.ts`: the five core services (each gets its own page under `/services/<slug>/`) and the "everything else" capabilities grid.
- `src/data/examples.ts`: worked examples. These are **concept builds** and are labelled "Concept" everywhere. When you have client work you can publish, add it with `kind: 'client'` and the label changes automatically.
- `src/data/studio.ts`: process steps, principles and homepage FAQs.

## SEO

- One page per service, each with its own title, description, social image and FAQ.
- JSON-LD structured data: `ProfessionalService` organisation, `WebSite`, `Service`, `FAQPage`, `BreadcrumbList`, `ItemList`.
- `sitemap-index.xml` (via `@astrojs/sitemap`), `robots.txt`, canonical URLs, Open Graph and Twitter cards.
- Self-hosted fonts, inlined CSS and almost no JavaScript. Lighthouse scores 97–99 for performance and 100 for accessibility, best practices and SEO.

Social share images live in `public/og/`. After changing service names or headlines, regenerate them with:

```bash
node scripts/generate-og.mjs   # needs Playwright + Chromium
```

## Design notes

- **Liquid glass:** `.glass` is a frosted material that works in every modern browser. In Chromium-based browsers, `src/scripts/liquid-glass.ts` adds real edge refraction using an SVG displacement map, applied through `backdrop-filter`. It respects `prefers-reduced-transparency` and `prefers-reduced-motion`.
- **Wallpapers** (`src/components/Wallpaper.astro`) are generated SVG colour fields with film grain, so the glass always has something to refract.
- **Type:** Schibsted Grotesk (UI and headings), Newsreader italic (accents), IBM Plex Mono (labels).

## Deploying

Any static host works: Cloudflare Pages, Netlify, Vercel or GitHub Pages.

- Build command: `npm run build`
- Output directory: `dist`
- Node 22.23 or newer (required by Astro 7)
