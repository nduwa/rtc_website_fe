# Rwanda Trading Company — Website

A modern, responsive website for Rwanda Trading Company (RTC), a Tier-1 specialty green
coffee exporter. Built with **Next.js (React) + TypeScript + Tailwind CSS**.

## Tech Stack

- **Next.js 16** (App Router) — React framework, runs on Node.js
- **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **lucide-react** icons
- Static-exportable — host on any server or CDN

## Requirements

- Node.js 18.18+ (LTS recommended)
- npm 9+

## Getting Started

```bash
npm install        # install dependencies
npm run dev        # dev server → http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, mission, stats, process cards, community CTA |
| `/about` | Company story, mission/vision/values, **interactive 33-station directory** |
| `/impact` | Farmer support programs, testimonials, environmental stewardship, stories |
| `/resources` | Coffee varieties, processing methods, downloadable documents |
| `/news` | Filterable news & stories feed |
| `/contact` | Contact form, headquarters details, map |
| `/sourcing`, `/processing`, `/export` | Process detail pages |

## Washing Station Directory (About page)

The 33 stations are data-driven from `src/lib/stations.ts` (parsed from RTC's official
company content document). Each card opens a modal with station details (certifications,
farmer network, processing methods, varieties, harvest season), a location map, and an
operations photo gallery.

- **Add/edit a station:** edit `src/lib/stations.ts`
- **Add station photos:** see `IMAGE_GUIDE.md`

## Project Structure

```
src/
├── app/                    # Pages (App Router)
│   ├── layout.tsx          # Root layout: fonts, header, footer, SEO metadata
│   ├── globals.css         # Design tokens (@theme) + component classes
│   ├── page.tsx            # Home
│   ├── about/              # About + station directory
│   ├── impact/  resources/  news/  contact/
│   └── sourcing/  processing/  export/
├── components/
│   ├── Header, Footer, Logo, PageHero, StatBar, Reveal, ProcessPage
│   └── stations/           # StationsGrid + StationModal (interactive)
└── lib/
    ├── images.ts           # Central image map (swap placeholders for RTC assets)
    ├── stations.ts         # 33 washing stations data
    └── news.ts             # News items
```

## Design System (`src/app/globals.css`, `@theme`)

- **Fonts:** Cormorant Garamond (display), Montserrat (body/UI)
- **Colors:** forest `#2C4A3B`, tan `#BE8B5E`, cream `#FAF8F2`, sand `#F4F1E8`,
  charcoal `#2A2A2A`, warm grey `#6B6B6B`

## Images

All imagery uses RTC's real photography, referenced from RTC's media CDN.
**See `IMAGE_GUIDE.md`** for details and optional self-hosting steps.

## SEO

Per-page metadata via the Next.js Metadata API; semantic HTML; Open Graph + Twitter tags.
Because pages are server-rendered/static (not a client-only SPA), content is fully visible
to search-engine crawlers — a key improvement over the previous build.

## Deployment

- **Node host:** `npm run build && npm start`
- **Static export:** add `output: "export"` to `next.config.mjs`, run `npm run build`,
  deploy the generated `out/` directory to any static host or your own servers.

## Roadmap (Phase 2)

- Headless CMS (self-hosted, e.g. Strapi) for the admin/back-office and dynamic news
- Real station galleries wired from the CMS
- Form submission endpoint / email integration
