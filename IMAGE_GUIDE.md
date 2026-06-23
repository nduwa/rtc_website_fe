# Image Guide

The site now uses **RTC's real photography**, referenced from RTC's media CDN
(`filesafe.space`). No placeholders remain.

## Where images are defined

- **Page & section images** — `src/lib/images.ts` (one named entry per image slot)
- **Washing-station galleries** — `src/lib/stations.ts` (each of the 33 stations has a
  `gallery` of 3 real photos; the first photo is also the card thumbnail)

## Optionally self-hosting the images

The images currently load from RTC's CDN, which is the simplest setup. If RTC's IT team
prefers to serve images from their own server instead:

1. Download the files referenced in `src/lib/images.ts` and `src/lib/stations.ts`.
2. Place them under `public/images/` (e.g. `public/images/stations/gaseke/1.jpg`).
3. Replace the CDN URLs in those two files with local paths (e.g. `/images/stations/gaseke/1.jpg`).

Because every image is referenced from just those two files, switching from CDN to
self-hosted is a contained find-and-replace — no component changes needed.

## Allowed image hosts

`next.config.mjs` whitelists the two RTC image hosts for Next.js image optimization:
`assets.cdn.filesafe.space` and `vibe.filesafe.space`. If you move images to a new host,
add it there too.
