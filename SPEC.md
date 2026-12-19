---
id: architecture
type: architecture-design
status: active
title: franklin-media-site — architecture
parent: goal
tags:
  - react
  - site
---

# SPEC — franklin-media-site

Two-page personal and company site for Franklin Media. Dark editorial aesthetic,
dot-matrix hero wordmark, horizontally pinned engagement track. Built with React,
TypeScript, Tailwind, shadcn, react-i18next and TanStack Router, prerendered to static
HTML and hydrated in the browser.

This document specifies the site as built. Where a behaviour was chosen for a reason,
the reason is recorded so a later change does not reintroduce the problem.

- **Status:** shipped to `https://franklinmedia.io`
- **Source of truth:** the React source in this repository — `src/`
- **Last verified:** 2026-12-14, against the built site

---

## 1. Purpose

Present an AI engineer's capability, and the company behind it, to prospective clients
and recruiters, in one page each, without requiring a runtime server. The pages are
published in English and Thai, and a visitor is sent to the language their browser asked
for.

Three audiences, in priority order:

1. **Prospective client** — needs to see capability backed by production engineering
   credibility, and find a way to make contact fast.
2. **Recruiter / platform** — scans for concrete tools, platform depth and delivery track
   record.
3. **Peer engineer** — arrives from the GitHub link and checks the technical claims.

## 2. Scope

**In scope.** Two pages: Franklin Media, the default page, outlining the marketing
services the company offers; and Daniel Franklin, the personal portfolio, with hero,
about, skills, engagements, method and contact. Both pages are published in English and
Thai, and each is a complete page in its language.

**Out of scope.** No blog, no CMS, no analytics, no contact form, no CV download, no
framework server, no video hosting or transcoding pipeline. GitHub is the single
outbound contact route.

The Franklin Media service copy is a placeholder. The service list and the detail for
each service are written up separately and are not part of this build.

## 3. Constraints

| # | Constraint | Reason |
|---|---|---|
| C1 | The build produces static HTML for every route | The site is read and indexed without scripting, and GitHub Pages serves files, so the content has to be in the document |
| C2 | Every route is hydrated, not rendered blank | The filters, the menu and the scroll work need React, so the runtime is kept and the server markup is reused |
| C3 | Third-party libraries are bundled from npm, never fetched at runtime | The site renders identically offline and behind a strict CSP |
| C4 | Fonts are self-hosted and are the only render-blocking asset | Prevents a flash of unstyled fallback and removes the last third-party request |
| C5 | A language is chosen by the browser, never by a server | GitHub Pages cannot read `Accept-Language` per request, so the root reads `navigator.languages` in the client |
| C6 | Every page exists in every language | A page missing from a language is missing from that language's site |
| C7 | Works with `prefers-reduced-motion: reduce` | Motion is decorative; nothing is communicated by it |
| C8 | The locale list is data | English and Thai ship now, more languages come later, and adding one is an entry plus its strings |
| C9 | Deployed by GitHub Actions from this repository | The live domain is served from `FranklinMedia/franklinmedia.github.io`, which holds this source |

## 4. File manifest

| Path | Role |
|---|---|
| `src/main.tsx` | The client entry: creates the router, hydrates the prerendered markup |
| `src/entry-server.tsx` | The server entry: renders a route to HTML and publishes the route table |
| `src/router.tsx` | The route tree and the router factory |
| `src/routes/` | Reserved for file-based routes; the tree is code-based in `src/router.tsx` |
| `src/content/` | The copy, as TypeScript modules: one file per page area, every language inside the same file |
| `src/content/site.ts` | The site parameters: the domain, the GitHub address, the social card |
| `src/i18n/config.ts` | The locale list: code, label, HTML language, direction |
| `src/i18n/locales/` | The interface strings, one file per locale |
| `src/components/layout/` | Header, mobile menu, skip link, cursor, page shell, locale document |
| `src/components/daniel/` | The personal page: hero, about, skills, work, process, contact, examples, video player |
| `src/components/media/` | The company page: hero, services, approach |
| `src/components/ui/` | The shadcn components, themed with the site tokens |
| `src/hooks/use-dot-matrix.ts` | The hero matrix |
| `src/hooks/use-scroll-effects.ts` | Lenis, ScrollTrigger, the reveals, the statement, the counters |
| `src/hooks/use-pinned-track.ts` | The pinned engagement track |
| `src/hooks/use-media-query.ts` | The viewport and reduced-motion queries |
| `src/styles/index.css` | The Tailwind theme: palette, type, easing, fonts, base layer |
| `scripts/prerender.mjs` | Writes every route to HTML and the language chooser |
| `scripts/build-wordmark.mjs` | Builds `public/daniel-wordmark.svg` from `public/logo.svg` |
| `scripts/verify.mjs` | Serves the build and checks it in Chromium |
| `public/logo.svg` | The Franklin Media wordmark, the source of the hero matrix |
| `public/daniel-wordmark.svg` | The Daniel Franklin wordmark, built from the logo by `scripts/build-wordmark.mjs` |
| `public/` | The logo, the wordmark, the social card, the favicons, the example clip and the resume PDF, copied to the site root |
| `.github/workflows/pages.yml` | Builds the site and deploys it to GitHub Pages |

Build output in `dist/`:

| Path | Role |
|---|---|
| `index.html` | The language chooser: a static page with the detection script |
| `en/index.html`, `th/index.html` | Franklin Media, in English and in Thai |
| `en/daniel-franklin/index.html`, `th/daniel-franklin/index.html` | Daniel Franklin, in English and in Thai |
| `assets/*.js`, `assets/*.css` | The client bundle, hashed |
| `assets/*.woff2` | The self-hosted fonts, hashed |
| `logo.svg`, `og.png`, `favicon.*`, `jaws.*` | Copied from `public/` |

## 5. Architecture

```
src/
├── main.tsx            client entry: create the router, hydrate the markup
├── entry-server.tsx    server entry: render a route to HTML
├── router.tsx          route tree: /$locale → index (Franklin Media), /daniel-franklin
├── content/            the copy, TypeScript modules, every language in one file
├── i18n/               locale list and interface strings
├── components/
│   ├── layout/         header, mobile menu, skip link, cursor, shell
│   ├── daniel/         the personal page
│   ├── media/          the company page
│   └── ui/             shadcn components
├── hooks/              matrix, scroll effects, pinned track, media queries
└── styles/index.css    the Tailwind theme

scripts/prerender.mjs   route → HTML, plus the language chooser at the root
```

### The build

`pnpm build` runs three steps:

1. `vite build` — the client bundle and the stylesheet.
2. `vite build --ssr` — a server bundle that can render a route to HTML.
3. `scripts/prerender.mjs` — renders every route, writes the HTML files, and writes the
   language chooser at the root.

The prerender reads the Vite manifest for the asset names, so it can run more than once
without a rebuild, and it injects the head values, the font preloads and the favicons
into each document.

### Routing and hydration

TanStack Router owns the route tree: `/$locale` with an index route for Franklin Media
and a `daniel-franklin` child route. The locale is a path parameter, so a page and its
translations are the same route under a different prefix.

**The app has a route at the site root as well.** It reads the browser's languages and
sends the visitor to `/en/` or `/th/`. In production the static chooser at the root
redirects before the app loads, so this route is the fallback; in development it is what
makes the dev server serve the site at its root instead of a blank page. An unknown URL
renders the not-found page.

**The router must render the same tree on the server and in the browser.** The router
wraps its matches in a Suspense boundary in the browser but not on the server, so the
client router is marked as hydrated (`router.ssr`) in `src/router.tsx`. Without it the
browser hydrates a different tree than the prerender wrote, React throws the tree away
and re-renders it, and every first paint is thrown away with it.

**The logo is not an `img`.** React 19 emits a preload link for an image during SSR and
places it inside the tree, which the browser does not reproduce, so the hydration fails.
The header mark is drawn as a background image instead, and the preload link is written
into the head by the prerender.

### i18n

`src/i18n/config.ts` holds the locale list: the code, the label, the HTML language and
the direction. Adding a language is one entry, one file of interface strings and the
strings for that language in the content modules.

The interface strings live in `src/i18n/locales/<locale>.ts` and are read with
react-i18next. The page copy lives in the content modules. The `lang` attribute stays on
`<html>`, where it belongs, for assistive technology and for the browser's own font
selection.

**The language hook.** The body carries the language of the page as a class, taken from
the language key: `en`, `th`, or whatever the next language is called. Style that
belongs to one language only goes under `body.th` or `body.en`, and the Thai line
heights are written that way. The class is written into the prerendered body and kept
in step on navigation by `LocaleDocument`, so a new language needs no template change.

**The instance is ready in the first tick.** The resources are inline, so the i18next
instance is initialised synchronously. An instance that is not ready yet would render
the keys instead of the copy on the first paint.

### Content

The copy is TypeScript, not markdown. Each module holds every language for its area,
keyed by locale:

```
src/content/daniel-franklin/
├── sections.ts     the section copy and the section list
├── skills.ts       the skill groups and the 24 skills
├── engagements.ts  the 6 engagements
├── examples.ts     the portfolio examples
└── index.ts        the page, assembled per locale
```

The section list is the single declaration of the page order: the page body, the header
nav and the mobile index are all rendered from it, and the counter in each section's
kick line is the position in that list.

## 6. Design system

### 6.1 Colour

| Token | Value | Use |
|---|---|---|
| `--color-bg` | `#09090A` | Page background, `theme-color` |
| `--color-panel` | `#141416` | Cards, chips, input fills |
| `--color-bone` | `#ECEAE4` | Primary text, settled matrix dots |
| `--color-smoke` | `#8B8B90` | Secondary text, muted labels |
| `--color-dim` | `#3A3A3F` | Hairlines, inactive borders, stroked card numerals |
| `--color-acid` | `#D4FF3F` | Accent, active matrix dots, selection, focus ring |

Acid is the single accent. It appears on: section markers, active filter buttons,
focused elements, the hero headline verb, card hover fill, the contact magnetic button,
the matrix dots while unsettled, the custom cursor.

### 6.2 Typography

Two families, both self-hosted as subsetted woff2 (latin and latin-ext), preloaded and
served with `font-display: swap`. No font service is contacted.

| Role | Family | Usage |
|---|---|---|
| Display | Big Shoulders Display, 400–900 | All headings, stat numerals, section numerals, card titles |
| Body | Familjen Grotesk, 400–600 | Paragraphs, nav links, buttons, chips |

Rules: display type is uppercase with `line-height` between 0.8 and 0.95 and tight
tracking. Body copy is 15–17px at `line-height:1.5`, colour `--color-smoke` unless it
is the lead paragraph of a block, which uses `--color-bone`.

### 6.3 Spacing and layout

- Page gutter is `--pad: clamp(20px, 3.334vw, 48px)`.
- Section top padding is `clamp(90px, 11vw, 170px)`.
- Grid: 12 columns for the manifesto and contact rows; 3 columns for skill cards and
  process steps; 4 columns for stats.

### 6.3a Thai line heights

The display face carries no Thai glyphs, so Thai text is set in the browser's fallback
font, and Thai puts vowel and tone marks above and below the consonants. The tight line
heights the Latin type wants clip those marks.

Every line height that is too tight for the script therefore has a Thai version, scoped
to `body.th` through the Tailwind `th:` variant: the body text goes to 1.7, the display
headings to 0.75 (the contact heading 1.35), the hero lead and the statement to 1.1,
the process reveal blocks to 1.075, the card titles to 1.1 and the smaller labels to
1.45. The hero lead's emphasis gets a 10px side margin. The English page is untouched:
its body carries the `en` class and no rule matches it.

### 6.3b The video player theme

The Video.js control bar is themed to the site rather than left at the library default:
the panel background with a `--color-dim` top rule, acid for the played progress and the
volume level, `--color-smoke` for the time readout, square corners throughout, and the
round knob dropped in favour of the acid fill. The time readout is not shown at all.

The rules are scoped to the player rather than to the vendor classes, so the site theme
wins on specificity rather than on source order.

### 6.3c The emphasised words

The copy carries its own markup for the words that carry the accent: `<em>` in the
hero lead and the manifesto, and an `acid` span in the contact headline. The stylesheet
turns the hero verb and the contact word into acid blocks and takes the italic off,
while the manifesto keeps acid type. The emphasis is a rule on the markup rather than a
class on every heading:

```css
.hero-lead em { font-style: normal; padding: 0 10px; background-color: var(--color-acid); color: var(--color-bg); }
.manifesto-title em { font-style: normal; color: var(--color-acid); }
.contact-title .acid { padding: 0 20px; background-color: var(--color-acid); color: var(--color-bg); }
```

A heading that renders the copy without these rules reads flat: the words come out
italic and in the body colour.

### 6.4 Motion

One easing curve throughout: `--ease-site: cubic-bezier(.16, 1, .3, 1)`. Durations
0.25–0.8s for state changes, 1.2–1.6s for entrance animations. Nothing loops except the
scroll drip indicator and the matrix simulation.

## 7. Page structure

### 7.1 Franklin Media `/en/`, `/th/`

The default page. The hero carries the same dot-matrix wordmark as the personal page,
with the lead and the two paragraphs below it, then a services grid of four service
lines, an approach section of three steps, and a contact block with the email address and
the GitHub button. The service copy is placeholder.

### 7.2 Daniel Franklin `/en/daniel-franklin/`, `/th/daniel-franklin/`

- **Hero.** Full viewport (`height: 100svh`, `min-height: 640px`). The canvas `#dots`
  carries the dot-matrix rendering of the `DANIEL FRANKLIN` wordmark, `aria-hidden`; the
  real heading is an `sr-only` `<h1>`. The meta row holds the lead headline, two
  paragraphs and the scroll indicator with a looping acid drip.
- **About `#about`.** Section marker `01 About`. A large lead statement whose words
  illuminate from `--color-dim` to `--color-bone` as it passes through the viewport; the
  word beginning "craft" lights in `--color-acid`. Two prose paragraphs, a chip list of
  15 skill tags, and the stats grid when it is enabled.
- **Skills `#skills`.** Heading `The full toolkit`, with a live count of shown skills
  against the 24 total. One filter button per category plus `All`, each showing its
  count. The active button is acid-filled with `aria-pressed="true"`. A search field
  filters on name, blurb and tag. Category and search combine: a skill must satisfy
  both. Three cards per row on desktop. Empty state: "No skills match that search."
- **Work `#work`.** Heading `Work that stayed shipped`, with a live `NN / 06` progress
  counter. Six engagement cards on a horizontal track, pinned for the length of its
  scroll distance on the desktop, stacked on a narrow viewport or when motion is off.
  Each card carries a type, title, date range, a hidden-until-hover description, and
  square-cornered technology tags, plus a large stroked ordinal.
- **Examples `#examples`.** One card per example, with a video player, the title and a
  one-line blurb. The section is in the section list, so it renders and counts in its
  kick line and the header nav. Both examples ship as placeholders pointing at the
  `jaws` clip.
- **Process `#process`.** Three steps — Orchestrate, Observe, Ship — each with a numeral,
  a body paragraph naming the specific tooling, and a tag line. Below them, a manifesto
  pairing a large statement with a supporting paragraph.
- **Contact `#contact`.** Closing headline, an availability paragraph, the email address
  as the primary link, a circular acid "Open GitHub" button, and the footer.

## 8. Data model

Content lives in `src/content/`, one module per area, and is read by the components.

**Skills** — 24 entries with `title`, `group`, `tag`, `blurb`. The five groups and their
order live in the same module. The category id and the card tag are different things:
the `data` group is labelled "Data & Messaging" but its cards carry the tags `Data` and
`Messaging`.

**Engagements** — 6 entries with `title`, `type`, `period`, `description` and `tags`.

**Sections** — the section list carries `{id, title, nav}`. The `id` names the section
component, the `title` is the label in the header nav and the mobile index, and `nav`
says whether the entry appears in the header nav.

**Examples** — one entry per example with `title`, `blurb`, `video`, `poster`, an
optional `mode` (`click`, `autoplay` or `hover`), an optional `aspect` and an optional
`captions` path.

## 9. Behaviour

### 9.1 Dot-matrix hero

The matrix is built once per width change and animated continuously while visible.

**Construction.** The artwork is the source, not type. The SVG is fetched, its
`aria-label="TM"` path is removed, and the result is rasterised into an offscreen canvas
and sampled on a grid to produce dot positions, so the dots follow the artwork's own
letterforms.

**The two pages carry different artwork.** The Franklin Media page samples `logo.svg`,
the `FRANKLIN MEDIA` lockup. The personal page samples `daniel-wordmark.svg`, the
`DANIEL FRANKLIN` lockup, which is built from the logo: the logo is one path with a
subpath per letter, so the letters are lifted out and laid out again. `DANIEL` is spelled
with the ordinary letters: the `D` and the `A` of `MEDIA`, the `N`, the `I` and the `L`
of `FRANKLIN`, and the `E` of `MEDIA`. `FRANKLIN` is the brand row moved down, with its
joined `A` and `N` left as they are. `scripts/build-wordmark.mjs` regenerates the file
from the logo.

Two rules govern that rebuild, and both were learned by breaking them:

- **A letter's contours stay in one path element.** The `D` of `MEDIA` is two subpaths:
  the outline and its counter. The counter is wound the other way, so in one path the
  non-zero fill rule cuts the hole. Split across two path elements each one fills on its
  own, the counter fills in and the `D` becomes a blob.
- **The spacing is the brand's.** The brand row is copied as it is, and the `DANIEL` row
  takes the gaps the brand uses between the same kinds of letters rather than an even
  one: 21 units before the `A`, 30 between the two diagonals, 43 after the `N`, 21 after
  the `I` and 32 after the `E`. Desktop: 8px grid, 2.2px radius. Mobile (under 760px): 5px grid, 1.5px
radius. The logo is a wide lockup, so it takes the width and gives back the height.

**The word gap is halved.** The artwork's own lockup leaves a wide band between the
`FRANKLIN` row and the `MEDIA` row. Both words are one path in the SVG, so the split is
measured on the raster rather than in the artwork: the largest empty band with ink above
and below it is the word gap, and the lower word is blitted up over half of it.

**Why the ™ is dropped.** The ™ is a path of its own in the SVG, and an 8px dot grid
cannot resolve a mark that small. The path is removed before rasterising, so the matrix
carries the wordmark alone. The header still uses the untouched `logo.svg` file.

**Fallback.** The name `DANIEL / FRANKLIN` set in Big Shoulders Display 900 is used when
the logo cannot be fetched or decoded, so the matrix is never empty.

**Animation.** Each dot has a delay derived from its x position, so the wordmark assembles
left to right. Dots ease toward their home position with damping `0.82`. A pointer
within 130px (60px mobile) pushes dots away radially. A dot more than 6px from home
renders acid; otherwise bone.

**The pull towards home never stops.** It is what makes a dot the pointer pushed aside
spring back once the pointer moves on. Gating the pull on "the dot has settled" leaves
the dots stranded where the pointer pushed them, which looks like a broken matrix.

**Visibility.** An `IntersectionObserver` stops the animation frame when the canvas leaves
the viewport and restarts it when it returns.

**Reduced motion.** No animation loop. Dots are drawn once at their home positions.

**Resize.** Debounced 200ms. Rebuild only when the canvas width actually changed, so a
mobile browser's address-bar resize does not rebuild the matrix.

### 9.2 Navigation header

The header is fixed, transparent, and uses `mix-blend-mode: difference` over the hero so
it reads as part of the artwork. As it passes over body content it takes a solid backing
(`--color-bg` at 88% opacity with a 12px backdrop blur) and switches to `--color-bone`
text.

**Critical constraint.** `mix-blend-mode: difference` inverts whatever is behind it. The
hero's bone dots passing behind the white logo would be inverted through the wordmark and
destroy it. The nav therefore must drop its blend *before* the matrix reaches the header.

The matrix build publishes its topmost ink row in canvas pixels. The nav computes its
switch point as:

```
navSolidAt = max(0, min(40, inkTop - logoBottom - 8))
```

where `logoBottom` is the logo's viewport-relative bottom edge, measured at build time.
The 8px is a safety margin, and the `min(40, …)` keeps the 40px ceiling.

**This logic must live outside the animation branch.** The nav state is a scroll listener
that runs regardless of the scroll library.

### 9.3 Anchor navigation

With the scroll library present, anchor clicks are intercepted and passed to
`lenis.scrollTo(el, { offset: -navH(), duration: 1.2 })`, where `navH()` is the header's
offset height plus 14. The hash is updated with `history.replaceState`. Modified clicks
and external links are left to the browser.

Without it, `html { scroll-padding-top: 80px }` handles the offset natively. The header
is 66px tall, so 80px clears it.

### 9.4 Scroll orchestration

Lenis owns the scroll position at `lerp: 0.09`. ScrollTrigger reads Lenis rather than
the native scroll event, so scrub animations and smooth scrolling never animate the same
value. Lenis is driven from `gsap.ticker` with `lagSmoothing(0)`.

Lenis is stopped while the mobile menu overlay is open.

### 9.4a The engagement track fallback

The horizontal track depends on the pinned scrub. If that scrub never registers, the
track stays at `transform: none` while the pin keeps `overflow: hidden`, so the cards
past the first three sit off-screen to the right with no way to reach them.

The layout therefore branches in React, not in CSS: the track is a row only when the
viewport is at least 761px wide **and** motion is allowed. Otherwise it stacks, the
descriptions are always visible and the progress counter is hidden, because the counter
tracks a horizontal position that does not exist.

The branch is capability-driven, not width-driven: whether the pinned scrub can run
depends on the scroll library and the reduced-motion preference, none of which change on
resize.

### 9.5 Reveal animations

Elements marked `.rv` start at `opacity: 0`, translated down 40px, and hidden. They are
revealed by `ScrollTrigger.batch` at `top 90%`, once each, with a 0.08s stagger.

**A hidden reveal is `visibility: hidden`, not only transparent.** A translated,
transparent heading sits over the content below it and swallows the clicks meant for that
content. The reveal sets the visibility back when it runs.

**Backstop.** An element already scrolled past when the page loads can never re-cross its
trigger, so it would stay invisible forever. A scroll listener collects such elements
and sets them visible. This covers restored scroll positions and hash landings on load.

The backstop reads all targets first and mutates them second, so no interleaved layout is
forced.

### 9.6 Mobile menu

Below 760px the inline nav links are hidden and a toggle button appears. The overlay is
a shadcn Dialog: `role="dialog"`, `aria-modal="true"`, and it covers the viewport.

Opening: sets `aria-expanded="true"`, swaps the button label, reveals the overlay, moves
focus to the first link, stops Lenis, and locks body scroll. Closing is triggered by the
toggle, by tapping any link, or by Escape, and returns focus to the toggle button.

The Dialog brings the focus trap the Hugo overlay lacked: Tab stays inside the overlay
while it is open.

### 9.7 Custom cursor

A 12px acid dot follows the pointer at lerp `0.18`, only on devices with a hover-capable
pointer and only when reduced motion is off. Over an engagement card it expands to 88px,
inverts to the background colour and reads "Read". Hidden entirely on touch devices.

**The label is empty until the pointer is over something.** The cursor renders the label
it is given and nothing else, so it never carries a word on the page at rest. The label
comes from the `data-cursor-label` attribute of the element under the pointer, and it is
localised rather than hard-coded.

**The label only goes when the pointer leaves the element.** Moving between the
children of a card fires an out event as well, so the handler checks the element the
pointer is moving to: if it is still inside the same card, the label stays.

### 9.8 Skills filtering

The filter is React state: the category and the search query. The visible skills are
derived from both, and the per-group count, the empty state and the `NN / 24 shown`
counter come from that one derivation, so they cannot drift.

### 9.8a The language chooser

The root of the site is a chooser, not a page of the site. It reads `navigator.languages`,
takes the first two letters of each entry, and sends the visitor to `/th/` when Thai is
among them and to `/en/` otherwise. It carries the `hreflang` links for both languages and
a one-second meta refresh to the English page, so a visitor without scripting still gets
the content. It is `noindex`.

Every language page carries a switcher in the header and in the mobile menu, linking to
the other language's page with `hreflang` and `lang` on the link.

### 9.9 Video players

One component renders every player. It takes `src`, `poster`, `mode`, `aspect`,
`captions` and `label`.

The component renders a native `<video>` element carrying the mode and the muting and
looping flags. The library is imported when the component mounts, so it is fetched only
on a page that holds a player, and the player degrades to the plain element if the
import fails.

**The frame follows the ratio.** The `aspect` key sets the shape of the frame, `16:9` by
default. The component carries the ratio as a number in a custom property, which the
fallback path puts on the plain video element as a CSS `aspect-ratio`, so the frame has
the same shape whether or not the library loaded.

Reduced motion turns the modes that move on their own into click to play: no autoplay, no
play on hover, the poster stays. The control bar is on in every mode, so a clip that
starts by itself can always be paused.

## 10. Accessibility

| Requirement | Implementation |
|---|---|
| Skip link | `.skip`, visible on focus, targets `#content` |
| Page heading | `sr-only` `<h1>`; the canvas is `aria-hidden` |
| Focus visibility | `:focus-visible` — 2px acid outline, 3px offset, on every interactive element |
| Filter state | `aria-pressed` on each filter button, `role="group"` with a label |
| Search label | `sr-only` `<label for="search">` |
| Menu semantics | `aria-expanded`, `aria-controls`, `aria-label` on the toggle; `role="dialog"`, `aria-modal` on the overlay |
| Focus management | Focus moves into the menu on open, returns to the toggle on close, and Tab stays inside the overlay |
| Reduced motion | All animation disabled; every `.rv` element forced visible; the track stacks |
| Selection | `--color-acid` background with `--color-bg` text |
| Video | A player is a native `<video>` with an `aria-label`; the fallback text inside the element links to the file |
| Moving video | Autoplay and hover modes are muted, and reduced motion turns both into click to play |
| Language | The switcher link carries `hreflang` and `lang`; the pages carry `lang` on `<html>` |

## 11. Responsive rules

| Breakpoint | Change |
|---|---|
| ≤ 900px | Skill cards to 2 columns; stats to 2 columns; prose to a single column; process steps stack; manifesto and contact rows collapse to one column; search field full width |
| ≤ 660px | The example grid drops to one column |
| ≤ 760px | Inline nav links hidden, menu toggle shown; hero becomes `88svh` with `min-height: 560px`; hero meta becomes a single column; scroll indicator hidden; work track becomes a vertical stack with card descriptions always visible; skill cards to 1 column; work progress counter hidden |

The work track stacks in two circumstances — a viewport of 760px or less, and motion
being off — and the progress counter is hidden in both, since it tracks a horizontal
position that does not exist.

## 12. Performance

- Every route is one HTML document with its content in the markup.
- The only render-blocking asset is the self-hosted font stylesheet; the fonts are
  preloaded.
- The matrix samples the canvas once per resize, not per frame.
- The animation loop stops when the canvas is off-screen.
- `devicePixelRatio` is capped at 2.
- Scroll and pointer listeners are passive where the event does not need to prevent
  default.
- The custom cursor uses a single `requestAnimationFrame` loop shared by all listeners.
- The video library is imported when a player mounts, so a page with no player never
  fetches it.
- Players use `preload="metadata"`, so the browser does not pull the whole video before
  the visitor asks for it.

## 13. SEO and social

- Canonical URL `https://franklinmedia.io/` for the Franklin Media page, and the page's
  own URL for the Daniel Franklin page.
- Title, description, Open Graph and Twitter card metadata with a 1200x630 image.
- `og:locale` follows the page language, and the other language is declared as
  `og:locale:alternate`.
- `hreflang` links for every locale, plus `x-default`.
- `theme-color` is `#09090A`, matching the page background.

## 14. Deployment

The live domain is served by **`FranklinMedia/franklinmedia.github.io`**, which holds this
repository's source (`CNAME` = `franklinmedia.io`). `.github/workflows/pages.yml` installs
the dependencies with pnpm, runs the build and publishes `dist/` through GitHub Pages.

Publishing is a push to `main`. The Pages build source must be set to **GitHub Actions**
(once, in repository settings) rather than the legacy branch-and-path source, because the
built site is not committed to the repository root.

```sh
pnpm install
pnpm build      # writes dist/
pnpm verify     # serves dist/ and checks the built site
```

Locally, `python3 -m http.server 8099 --directory dist` serves the built site, which is
how the checks in section 15 are run.

## 15. Verification

`pnpm verify` serves `dist/` the way GitHub Pages does, opens the routes in Chromium and
checks the behaviour. The checks that must pass before any change is considered done:

1. **Root redirect.** The site root sends the visitor to `/en/` or `/th/`, with no console
   errors.
2. **The personal page.** The title, 24 skill cards, 6 engagement cards, 2 example cards,
   3 process steps, the hero canvas and the split statement are in the document, with no
   console errors.
3. **The matrix.** The pointer pushes the dots aside and they spring back once it moves
   away. The check runs at the top of the page, because the animation stops when the
   canvas leaves the viewport.
4. **Filter.** Searching `kafka` yields one card, clearing it restores 24, and a
   category button filters to that category.
5. **Nav.** The header's blend is `normal` once the page is scrolled, and the header
   carries the five section links on the desktop. Below 760px the links are hidden and
   the toggle takes their place.
6. **The company page.** The title, the four services and the three approach steps render,
   the page carries the wordmark, and there are no console errors.
7. **Thai.** The Thai page declares `lang="th"`, its body carries the `th` class, and it
   carries the same number of cards.
8. **Mobile menu.** The toggle opens the overlay, focus lands inside it, and Escape
   closes it.
9. **Reduced motion.** Every reveal is visible and the track stacks.
10. **The emphasised words.** The hero lead and the contact word are acid blocks and the
    manifesto emphasis is acid type.
11. **The cursor.** It shows no label at rest, reads "Read" over an engagement card, and
    drops the label again when the pointer leaves.

A clean console matters as much as the counts: a hydration mismatch throws the
prerendered markup away and re-renders the page in the browser, which is both a wasted
paint and a sign that the server and the client disagree.

## 16. Known limitations

### Accessibility gaps

- **Non-text contrast on control borders is below WCAG 1.4.11.** The resting border of the
  filter buttons and the search input is `--color-dim` (`#3A3A3F`), and both pairings fall
  short of the 3:1 that 1.4.11 requires for the visual boundary of a user interface
  component:
  - Filter buttons: the button background is transparent, so the ring sits on `--color-bg`
    (`#09090A`) — **1.76:1**.
  - Search input: the input carries its own `--color-panel` (`#141416`) background —
    **1.63:1**.

  Only the resting state fails. The hover and focus states swap the ring to `--color-acid`
  (17.2:1 on `--color-bg`, 15.9:1 on `--color-panel`), and the pressed filter button is
  acid-filled. This is a 1.4.11 edge rather than a hard failure, because both controls
  remain identifiable by their text labels and the input by its placeholder.
- **The count numeral on the pressed filter button fails WCAG 1.4.3.** The count inside an
  active filter button is `rgba(9,9,10,.55)` over the `--color-acid` fill, which composites
  to `#647822` on `#D4FF3F` — **4.27:1**, against the 4.5:1 that 1.4.3 requires for 15px
  bold text. The label text beside it is `--color-bg` on `--color-acid` and passes; only
  the numeral fails.

The focus trap that the Hugo overlay lacked is closed: the shadcn Dialog traps Tab while
the menu is open.

### Content gaps

- **The Franklin Media service copy is placeholder.** The four service lines, their blurbs
  and the approach steps are written to be replaced when the services are written up.
- **No captions ship.** The player takes a `captions` path and renders a `<track>`, but no
  `.vtt` file is in the repository.
- **The example video is one H.264 MP4 with no alternative.** There is no WebM or AV1
  alternative, so the clip will not play in a browser without H.264 support.

### Deployment gaps

- **The English URL moves.** The site root used to serve the English page. It now serves
  the language chooser, and the English Franklin Media page lives at `/en/`. The chooser
  redirects every visitor and the `hreflang` links point at both, but search engines will
  treat `/` and `/en/` as two URLs until they re-index.

## 17. Change constraints

- **Never reintroduce a third-party origin.** Libraries and fonts are bundled into the
  site's own files. A CDN link, a font service link or an analytics beacon all break the
  guarantee that the site renders identically offline and behind a strict CSP.
- **Never let the server and the browser render a different tree.** The router's
  Suspense boundary and the logo preload are the two places where they have drifted. A
  hydration mismatch throws the prerendered markup away.
- **Never let an animation be the only path to content.** Every `.rv` element has a
  visible fallback, and the engagement track stacks when the pinned scrub cannot run.
- **Never make the video library required.** The player keeps working when the import
  fails: the native element carries the poster and the controls.
- **Keep the section list in the content module.** The page body, the header nav and the
  mobile index are rendered from it. Adding a section means adding one entry there and
  one component.
- **Never let a language lose a page.** Every content module carries every language, so a
  missing translation is a hole in the content, not a missing route.
- **Keep the copy in `src/content/`.** Components hold scaffolding only.
- **Never render the copy's inline markup unstyled.** The words the copy marks for
  emphasis are the acid blocks (hero, contact) and the acid type (manifesto), and the
  rules that do it live in the stylesheet.
- **Never put the language hook back on `html:lang`.** The body carries the language
  key as a class (`body.th`, `body.en`), which is what the per-language styles hang off.
- **Never split a letter's contours across path elements.** The counters of the `D` and
  the `A` are separate subpaths in the artwork, and they only cut their holes while
  they share a path with their outline.
- **Preserve the nav height at 66px.** The header height feeds the scroll offset and the
  80px `scroll-padding-top`.
- **The header's links are hidden below 760px, not everywhere.** The links are the
  desktop navigation and the toggle is the mobile one; hiding the links at every width
  leaves the site with no navigation at all.

## 18. Verification record

Every check in section 15 was run against the built site on 2026-12-14, at 1440x900 and
390x844, in Chromium 1440.

| Check | Result |
|---|---|
| Root redirect | `/` → `/en/`, no console errors |
| The personal page | 24 skill cards, 6 engagement cards, 2 example cards, 3 process steps, the hero canvas, the statement split into words, no console errors |
| The matrix | The pointer pushes the dots aside (2982 acid dots), they spring back when it moves away (0 left) |
| Filter | `kafka` → 1 card, cleared → 24 cards, category `AI Systems` → 6 cards |
| Nav blend | `normal` once scrolled |
| The header | The five section links are shown on the desktop and hidden below 760px, where the toggle takes their place |
| The company page | 4 services, 3 approach steps, the wordmark canvas, no console errors |
| Thai | `lang="th"`, body carries `th`, 24 cards |
| Mobile menu | The overlay opens, focus lands inside it, Escape closes it |
| The emphasised words | The hero lead and the contact word are acid blocks; the manifesto emphasis is acid type |
| The cursor | No label at rest, "Read" over an engagement card, no label again once the pointer leaves |
| Reduced motion | Every reveal visible, the track stacks |

The hydration was fixed in two rounds. The router wraps its matches in a Suspense boundary
in the browser but not on the server, and the logo's React preload link broke the tree;
both are recorded in sections 5 and 17 so they are not reintroduced.
