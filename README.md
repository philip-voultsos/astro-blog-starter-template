# Philip Voultsos — Academic Profile

An Astro academic profile site designed around **Google Material Design 3 (M3)** principles — featuring tonal surface hierarchy, accessible state layers, structured containment, and clean scholarly typography (`DM Sans`, `Inter`, and `Charis SIL`).

## Run locally

```sh
npm install
npm run dev
```

Astro prints the local address after the development server starts.

## Project structure

- `src/content/profile.ts` — profile copy, research details, studies, and appointments
- `src/pages/index.astro` — overview, academic interests, selected work, and studies
- `src/pages/about.astro` — academic background and sidebar summary
- `src/pages/cv.astro` — embedded CV viewer and Material 3 Extended FAB download action
- `src/pages/404.astro` — not-found page
- `src/components/` — shared Material 3 Top App Bar, Footer, and head metadata
- `src/styles/global.css` — Material Design 3 color tokens, shape scale, typography, state layers, and responsive layout
- `src/scripts/liquid-nav.ts` — Top App Bar scroll elevation and M3 active navigation indicator
- `src/scripts/motion.ts` — subtle, reduced-motion-safe scroll entrance transitions
- `public/cv.pdf` — academic CV

The site builds to static output and preserves the Cloudflare Workers adapter and Keystatic configuration. Profile text is kept in `src/content/profile.ts` so it can be edited cleanly without changing page markup.

## Before deployment

Confirm the canonical URL in `astro.config.mjs` and check that the CV, email address, and LinkedIn profile are current.

```sh
npm run build
```

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run deploy` | Deploy with Wrangler / Cloudflare Workers |
