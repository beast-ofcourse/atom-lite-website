# Atom-lite website

The public site for [Atom-lite](https://github.com/beast-ofcourse/atom-lite): a
product showcase, install path, and documentation surface. Built with Next.js
16 (App Router), React 19, GSAP, and a small WebGL paper shader.

## Run locally

```bash
npm install
npm run dev            # http://localhost:3000
npm run typecheck
npm test               # docs integrity, built output, accessibility wiring
npm run docs:check     # docs structure, source paths, no private ADR links
npm run build
npm start              # production server on :3000
```

`npm test` and the build-output tests read `.next/server/app/*.html`, so run
`npm run build` first.

The dev server allows `127.0.0.1` as a local origin for tooling.

## Deploy

The project is ready for Vercel with zero configuration. `.env.production`
sets the canonical origin for `metadataBase`, `robots.txt`, and `sitemap.xml`.
If the domain changes, update `.env.production` and rebuild. Without the
variable those files use `http://localhost:3000` so no domain is invented.

## Content

Product truth lives in `PRODUCT.md` at this folder's root and in the Atom-lite
repository. Documentation pages are authored in `lib/docs.ts` and mirror the
published `Atom-lite/docs/` structure: four groups (Get started, Use,
Customize, Reference) and 14 pages, each linking to its real Markdown source.
Private ADRs are intentionally never linked from published docs. Do not add
testimonials, customer counts, pricing, or other claims the repository cannot
support.

Real product material in `public/assets/`:

- `Atom-lite-tui.png` — real Atom-lite terminal interface capture (startup
  screen) shown in the homepage hero
- `demo-session.mp4` — terminal session recording
- `Dark-theme.png`, `Light-theme.png` — browser UI captures
- `Dark-theme-card.png`, `Light-theme-card.png` — 1200×675 derivatives used by
  the browser-surface chapter
- `demo-session-poster.jpg` — poster frame derived from the recording

Each raster carries embedded provenance in its `impeccable:prompt` PNG text
chunk. Keep it when replacing assets.

## Design

The committed visual world is "The Catalogue Drawer" — a kraft card catalogue.
Its contract is in `.impeccable/surfaces/home.md`. `DESIGN.md` records the
system, and `.impeccable/design.json` carries the machine-readable sidecar.

The homepage hero pairs the stamped install slip with the real Atom-lite TUI
capture. Motion is GSAP: one orchestrated hero entrance, a paper WebGL shader,
and scroll-triggered reveals with `ScrollTrigger` and `DrawSVGPlugin` for the
architecture diagram. Every timeline runs inside `gsap.matchMedia()` and stops
under `prefers-reduced-motion`.

The GSAP agent skills (official `greensock/gsap-skills`) are installed under
`.agents/skills/` alongside the Impeccable skill.

## Live data

The header shows the npm total download count for `atom-lite`.
`components/NpmDownloads.tsx` requests `/api/npm-downloads`, and
`app/api/npm-downloads/route.ts` sums the npm registry's download point API
over the package's full published range with a one-hour server cache. The count
is never hardcoded: if the npm API is unreachable the header shows a dash
instead of a stale or invented number.
