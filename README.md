# Philip Voultsos — Personal Website

A personal website built with Astro and styled around **Google Material Design 3 (M3)** (`DM Sans` and `Inter`, tonal surface hierarchy, accessible state layers, and responsive layout).

## Run locally

```sh
npm install
npm run dev
```

## Project structure

- `src/content/profile.ts` — bio copy, activities, roles, subjects, and awards
- `src/pages/index.astro` — home page with headshot, highlights, and roles
- `src/pages/about.astro` — about page and at-a-glance sidebar
- `src/pages/cv.astro` — embedded CV viewer and download actions
- `src/pages/404.astro` — not-found page
- `src/components/` — shared Material 3 Top App Bar, Footer, and head metadata
- `src/styles/global.css` — Material Design 3 tokens, components, and responsive styles
- `public/headshot.jpg` — profile portrait
- `public/cv.pdf` — downloadable CV

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run deploy` | Deploy with Wrangler / Cloudflare Workers |
