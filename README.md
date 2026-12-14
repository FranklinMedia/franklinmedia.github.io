# franklin-media-site

Two pages for Franklin Media, published in English and Thai at
`https://franklinmedia.io`.

- **Franklin Media** — the default page, at `/en/` and `/th/`. Outlines the marketing
  services Franklin Media offers. The service copy is placeholder for now.
- **Daniel Franklin** — the personal portfolio, at `/en/daniel-franklin/` and
  `/th/daniel-franklin/`. Hero, about, skills, engagements, method and contact.

The site root reads the browser's languages and sends the visitor to the right one.

## Stack

TypeScript, React, Tailwind, shadcn, i18n with react-i18next, TanStack Router, pnpm,
Vite. Every route is rendered to HTML at build time and hydrated in the browser. GSAP,
Lenis and Video.js are bundled into the site's own files, so no third-party origin is
contacted at runtime.

## Repository

- `src/content/` — the copy, as TypeScript modules. One file per page area, every
  language inside the same file.
- `src/components/daniel/` — the personal page: hero, about, skills, work, process,
  contact, and the video player.
- `src/components/media/` — the Franklin Media page: hero, services, approach, contact.
- `src/components/layout/` — header, mobile menu, skip link, cursor, page shell.
- `src/components/ui/` — the shadcn components, themed with the site tokens.
- `src/hooks/` — the dot matrix, the scroll orchestration, the pinned track.
- `src/i18n/` — the locale list and the interface strings.
- `src/styles/index.css` — the Tailwind theme: palette, type, easing, fonts.
- `scripts/prerender.mjs` — writes every route to HTML and the language chooser.
- `scripts/verify.mjs` — serves the build and checks it in Chromium.
- `scripts/build-wordmark.mjs` — builds the personal wordmark from the logo.
- `scripts/build-wordmark.mjs` — builds the personal wordmark from the logo.
- `.github/workflows/pages.yml` — builds the site and deploys it to GitHub Pages.
- `SPEC.md` — the site specification: design system, behaviour, accessibility,
  deployment, verification and known limitations.

## Commands

```sh
pnpm install
pnpm dev          # the dev server
pnpm build        # client build, SSR build, prerender
pnpm verify       # serves dist/ and checks the built site in Chromium
pnpm typecheck
```

To look at the built output exactly as it is deployed:

```sh
pnpm build
python3 -m http.server 8099 --directory dist
```

## Deployment

The live domain `franklinmedia.io` is served by **FranklinMedia/franklinmedia.github.io**
(`CNAME` = `franklinmedia.io`), which is this repository. GitHub Actions builds it and
publishes `dist/` to GitHub Pages on every push to `main`.

One-time repository setting: **Settings → Pages → Build and deployment → Source must be
"GitHub Actions"**, not "Deploy from a branch". The built site is not committed to the
repository, so the legacy branch source would serve the source tree.
