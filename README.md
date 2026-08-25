# SPS Homes and Developers LLP — Landing Page

A luxury real estate landing page built with React 19, TypeScript, Vite, Tailwind CSS v4, Motion (Framer Motion) and GSAP.

## Sections

- **Hero** — full-bleed video background with scroll-driven parallax and a kinetic headline reveal
- **Our Promise** — pinned parallax video panel alongside four brand pillars
- **Our Purpose** — sticky vision statement with animated count-up statistics
- **Our Presence** — filterable property gallery with hover-preview videos and a lightbox
- **Lead capture** — validated enquiry form (React Hook Form + Zod), also available as a modal from any "Enquire Now" button

## Getting started

Requires Node 20.17+ / 22.9+ (this project was built and tested on Node 25).

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build
- `npm run lint` — run oxlint

## Notes

- Video assets live in `public/media/` and are large (~550MB total); `property-5.mp4` alone is ~294MB. Consider compressing/transcoding before deploying, or swapping in your own optimized footage.
- Dark mode is the default theme; a light theme is available via the toggle in the navbar and persists to `localStorage`.
- All property names, localities, and statistics in `src/lib/data.ts` are placeholder content — replace with real project data before going live.
