# AranTech website

Website for AranTech, a Canadian studio that builds simple software for small businesses: automation, customer tracking (CRM), business systems (ERP), websites and AI video.

The site is written for owners with no tech background. Plain-English names come first and the industry terms second, and short guides explain each service in small chunks.

Built with [Astro](https://astro.build) as a fully static site. No UI framework, hand-written CSS, and a few small scripts.

## Site settings

The site is configured for `https://arantech.ca` and `info@arantech.ca`. To change them, edit `src/config.ts`:

| Setting | What it does |
| --- | --- |
| `url` | Your real domain. Used for canonical links, the sitemap, robots.txt and social cards. |
| `email` | Shown across the site and used by the contact form. |
| `social` | LinkedIn, Instagram, X and YouTube links. Empty ones are hidden. |

Also check the statements in `src/data/studio.ts` (process, principles, FAQs) and the contact page's "What happens next" list. They describe how you work, such as a fixed price for the first project, a free 30-minute call, replying within a working day and clients owning the code. Edit anything you don't want to commit to.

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

- `src/data/services.ts`: the five core services (each gets its own page under `/services/<slug>/`) and the "everything else" capabilities grid. Each service has a plain name (`plain`), a short label (`chip`) and the industry name (`name`).
- `src/data/examples.ts`: worked examples. These are **concept builds** and are labelled "Concept" everywhere. When you have client work you can publish, add it with `kind: 'client'` and the label changes automatically.
- `src/data/studio.ts`: process steps, principles and homepage FAQs.
- `src/data/industries.ts`: the industry pages (`/industries/<slug>/`): where the hours go, what we'd set up, before and after, tools, related work and FAQs. Only link builds to real services and examples that exist.
- `src/data/guides.ts`: the plain-English guides (`/guides/<slug>/`) and the “sounds familiar” list used by the Start here page (`/start/`).

## SEO

- One page per service and per industry, each with its own title, description, social image and FAQ. Titles use the words people search for ("AI automation", "AI agents", "AI chatbot", "Canada"), while the pages themselves lead with plain language.
- `/llms.txt` gives AI search tools (ChatGPT, Perplexity, Claude and others) a plain summary of the site, built from the same data files.
- JSON-LD structured data: `ProfessionalService` organisation, `WebSite`, `Service`, `FAQPage`, `BreadcrumbList`, `ItemList`.
- `sitemap-index.xml` (via `@astrojs/sitemap`), `robots.txt`, canonical URLs, Open Graph and Twitter cards.
- Self-hosted fonts, inlined CSS and almost no JavaScript. Lighthouse scores 97–99 for performance and 100 for accessibility, best practices and SEO.

Social share images live in `public/og/`. After changing service or industry names or headlines, regenerate them with:

```bash
node scripts/generate-og.mjs   # needs Playwright + Chromium
```

## Design notes

- **Identity:** paper, ink and one signal orange. The visual language is technical drawing: a measured grid with orthogonal wiring and nodes (`src/components/Schematic.astro`, generated from a seed). There are no gradients.
- **Logo:** a lowercase “a” drawn as wiring. The hook and the bowl merge into one line that leaves through an orange output node (`src/components/Logo.astro`, `public/favicon.svg`).
- **Order desk demo** (`src/components/OrderDesk.astro`, `src/scripts/order-desk.ts`): a working order-intake pipeline that runs in the browser. It reads informal English orders with typos, matches them to the catalogue of a fictional Ontario café supplier, adds HST (basic groceries zero-rated), flags anything uncertain and drafts the order and reply for a person to approve. The supplier, catalogue and customers are fictional, and the page says so.
- **Scrolling:** nothing fades or slides in, and content is always visible. As a section scrolls into view, its rule line draws itself across with a short orange pulse, list lines draw in one after another, and the "How it works" timeline lights each step as the line reaches it (`initDraw` in `src/scripts/liquid-glass.ts`, styles in `global.css`). Reduced-motion users see everything already drawn.
- **Liquid glass:** `.glass` is a clear, lightly frosted material. In Chromium-based browsers, `src/scripts/liquid-glass.ts` adds real edge refraction through an SVG displacement map, and it's most visible where glass sits over the wiring. It respects `prefers-reduced-transparency` and `prefers-reduced-motion`.
- **Cursor** (`src/components/Cursor.astro`): a drafting-tool cursor. With a mouse: corner brackets that snap around links and buttons with the logo's orange node on the corner, a faint orange trail that routes at right angles like the wiring, and the pointer's coordinates over a drawing board. On touch screens the same pieces appear as feedback under the finger (taps snap the brackets, drags leave the trail) and fade after it lifts. Text fields keep the normal cursor, and reduced-motion users get none of it.
- **Type:** Schibsted Grotesk (UI and headings) and IBM Plex Mono (labels and data).

## Website assistant

A chat assistant (bottom-right on every page) helps visitors work out whether AranTech can help. When they want a person to follow up, they tap **Send this chat to the team**, add their name and an email or phone number, and the conversation is emailed to you.

- **Code:** `worker/` runs on Cloudflare at `/api/chat` (replies) and `/api/enquiry` (emails the chat). The assistant's instructions and knowledge are built from the site's own data files (`worker/knowledge.ts`), so editing services, guides or FAQs updates what it knows.
- **Model and cost:** Google's Gemma 4 (`@cf/google/gemma-4-26b-a4b-it`) on Cloudflare Workers AI, using the free daily allowance of 10,000 Neurons. Each reply uses about 60 Neurons, so that covers roughly 150 replies a day. On the Workers Free plan you can't be charged: if the allowance runs out, the assistant pauses until it resets at 00:00 UTC (7 pm Eastern, 8 pm in summer), and visitors can still send their chat to the team. Usage is under **AI → Workers AI** in the dashboard.
- **Safety:** the AI only writes replies. It can't send anything and never sees contact details; the visitor sends the chat themselves. It only uses the site's facts and never invents prices or results. Requests are size-limited and rate-limited.

Setup, in Cloudflare under **Workers & Pages → arantech-website → Settings → Variables and Secrets**:

| Name | Type | Value |
| --- | --- | --- |
| `LEAD_TO` | Text | The inbox that receives enquiries. It must be a **verified destination address** in Email Routing. |
| `AI_MODEL` | Text | Optional. Another Workers AI text model, e.g. `@cf/zai-org/glm-4.7-flash` |
| `ASSISTANT` | Text | Optional. `off` hides the assistant without a redeploy. |

Until `LEAD_TO` is set, "Send this chat to the team" opens the visitor's own email app with the conversation filled in.

## Deploying

Any static host works: Cloudflare Pages, Netlify, Vercel or GitHub Pages.

- Build command: `npm run build`
- Output directory: `dist`
- Node 22.23 or newer (required by Astro 7)
