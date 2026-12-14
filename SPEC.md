# SPEC — developer-skills-site

Personal portfolio and capability listing for Daniel Franklin. Single-page, static, built
with Hugo. Dark editorial aesthetic, dot-matrix hero, horizontally pinned engagement track.

This document specifies the site as built. Where a behaviour was chosen for a reason, the
reason is recorded so a later change does not reintroduce the problem.

- **Status:** shipped to `https://franklinmedia.io`
- **Source of truth:** the Hugo source in this repository — `content/`, `layouts/`, `assets/`
- **Last verified:** 2026-12-02, against the Hugo build

---

## 1. Purpose

Present an AI engineer's capability to prospective clients and recruiters in one page, in
under a minute of reading, without requiring a runtime server. The page is published in
English and Thai, and a visitor is sent to the language their browser asked for.

Three audiences, in priority order:

1. **Prospective client** — needs to see AI capability backed by production engineering
   credibility, and find a way to make contact fast.
2. **Recruiter / platform** — scans for concrete tools, platform depth and delivery track
   record.
3. **Peer engineer** — arrives from the GitHub link and checks the technical claims.

## 2. Scope

**In scope.** One page containing: hero, about statement, skill inventory with filtering,
selected engagements, portfolio examples with video, working method, contact. The page is
published in two languages, English and Thai, each a complete page with its own content.

**Out of scope.** No blog, no CMS, no analytics, no contact form, no CV download, no second
page, no framework runtime, no video hosting or transcoding pipeline. GitHub is the single
outbound contact route.

The site is one page with one stylesheet and one script. It is not a multi-page site and
carries no per-page component model, so a static site generator is used for the build and
for the content, not for routing.

## 3. Constraints

| # | Constraint | Reason |
|---|---|---|
| C1 | One Hugo build produces the site in both languages; CSS and JS are separate fingerprinted assets | The content lives in `content/` and the markup in `layouts/`, so a template and a copy edit are different jobs |
| C2 | No framework runtime | React/Vue would add a hydration cost for a page with no shared state; Hugo renders static HTML and ships no runtime |
| C3 | Third-party JS is vendored into the repository and optional, never required | Site must be fully readable and navigable when the library scripts fail to load, and no third-party CDN is contacted at runtime. Video.js is the fourth vendored library and follows the same rule: the player degrades to a plain `<video>` |
| C4 | Fonts are self-hosted and are the only render-blocking asset | Prevents flash of unstyled fallback and removes the last third-party request |
| C5 | Single page per language, hash-anchored navigation | No routing needed for six sections |
| C9 | A language is chosen by the browser, never by a server | GitHub Pages serves static files and cannot read `Accept-Language` per request, so the root of the site is a detection page that reads `navigator.languages` in the client |
| C10 | Every page exists in every language | Hugo has no content fallback: a page missing from a language is missing from that language's site, so a translation is a file beside its English original |
| C6 | Deployed by GitHub Actions from this repository | The live domain is served from `FranklinMedia/franklinmedia.github.io`, which now holds the Hugo source |
| C7 | Works with `prefers-reduced-motion: reduce` | Motion is decorative; nothing is communicated by it |
| C8 | No `node_modules`, no lockfile | The toolchain is one static Hugo binary |

## 4. File manifest

Source layout of the repository:

| Path | Role |
|---|---|
| `hugo.toml` | Site configuration: base URL, params, markup and build settings |
| `content/_index.md` | Home page front matter: title, description, keywords, and the section list |
| `content/*.th.md` | The Thai translation of every content file, beside its English original |
| `i18n/en.toml`, `i18n/th.toml` | The interface strings for each language |
| `content/sections/*.md` | One file per section: hero, about, skills, work, examples, process, contact |
| `content/skills/*.md` | One file per skill: 24 files, front matter carries name, group, tag, blurb |
| `content/engagements/*.md` | One file per engagement: 6 files, front matter carries type, period, description, tags |
| `content/examples/*.md` | One file per example: front matter carries title, blurb, video, poster, mode |
| `layouts/index.html` | The page: composes the section partials from the section list |
| `layouts/alias.html` | The site root: the language chooser |
| `layouts/partials/*.html` | One partial per section plus `head.html` and `scripts.html` |
| `layouts/partials/video-player.html` | The video player component, one partial for every player |
| `layouts/partials/aspect-ratio.html` | The numeric ratio for an aspect string, `16:9` or a number |
| `layouts/shortcodes/video.html` | Markdown front door to the video player component |
| `assets/css/style.css` | The whole stylesheet, source form |
| `assets/js/app.js` | The whole script, source form |
| `assets/vendor/js/video.min.js` | Video.js 8.23.4, vendored, Apache 2.0 |
| `assets/vendor/css/video-js.css` | Video.js control bar styles, vendored, icon font inlined |
| `static/jaws.mp4`, `static/jaws.jpg` | The example clip and its poster |
| `static/logo.svg` | Franklin Media mark shown in the header |
| `static/og.png` | 1200x630 social card, dot-matrix name in site palette |
| `static/favicon.svg` | Single acid `#D4FF3F` dot on transparent background |
| `static/favicon-16.png`, `static/favicon-32.png` | Raster fallbacks |
| `static/favicon.ico` | Multi-size fallback, also answers the implicit `/favicon.ico` request |
| `.github/workflows/pages.yml` | Builds the site and deploys it to GitHub Pages |

Build output in `public/`:

| Path | Role | Referenced |
|---|---|---|
| `index.html` | The whole page | — |
| `css/style.min.<hash>.css` | Stylesheet, minified and fingerprinted | relative path, with SRI |
| `js/app.min.<hash>.js` | Script, minified and fingerprinted | relative path, with SRI, `defer` |
| `vendor/js/video.min.<hash>.js` | Video.js, only on pages with a player | relative path, with SRI, `defer` |
| `vendor/css/video-js.min.<hash>.css` | Video.js control bar styles, loaded without blocking render | relative path, with SRI |
| `logo.svg` | Header mark | relative path |
| `og.png` | Social card | **absolute** `https://franklinmedia.io/og.png` |
| `favicon.svg`, `favicon-16.png`, `favicon-32.png`, `favicon.ico` | Favicons | relative path |
| `robots.txt`, `sitemap.xml` | Generated by Hugo | — |

`og.png` is referenced by absolute URL, so it must be published at the domain root; Hugo
copies it verbatim from `static/`, so it keeps that path.

## 5. Architecture

```
content/ + layouts/  (Hugo build)
├── content/_index.md        home front matter and the section list
├── content/sections/*.md    section copy
├── content/skills/*.md      24 skills
├── content/engagements/*.md 6 engagements
├── content/examples/*.md    portfolio examples
├── content/*.th.md          the Thai translation of each of the above
└── layouts/
    ├── index.html           the page
    ├── partials/head.html   meta, Open Graph, fonts, stylesheet, boot script
    ├── partials/fonts.html  self-hosted @font-face rules and font preloads
    ├── partials/nav.html    fixed header
    ├── partials/mnav.html   mobile menu overlay (dialog)
    ├── partials/hero.html   canvas dot-matrix + meta row
    ├── partials/about.html statement, prose, chip list, stats
    ├── partials/skills.html filter bar + grouped skill cards
    ├── partials/work.html   pinned horizontal engagement track
    ├── partials/examples.html example grid with video players
    ├── partials/process.html three method steps + manifesto
    ├── partials/contact.html headline, contact block, footer
    ├── partials/video-player.html the video player component
    ├── shortcodes/video.html markdown front door to the player component
    └── partials/scripts.html vendored library scripts + the fingerprinted app script

public/index.html
├── <head>          meta, Open Graph, Twitter card, fonts, stylesheet
├── <body>
│   ├── .skip        skip link
│   ├── header.nav   fixed header: logo + 5 anchors + mobile toggle
│   ├── .mnav        mobile menu overlay (dialog)
│   ├── main#content
│   │   ├── .hero        canvas dot-matrix + meta row
│   │   ├── #about       statement, prose, chip list, stats
│   │   ├── #skills      filter bar + grouped skill cards
│   │   ├── #work        pinned horizontal engagement track
│   │   ├── #examples    example cards with video players
│   │   ├── #process     three method steps + manifesto
│   │   └── #contact     headline, contact block, footer
│   ├── .cur        custom cursor
│   └── <script>    deferred: filters, menu, matrix, scroll effects, cursor, players
└── vendor (optional)  GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.13, Video.js 8.23.4, served from the site root
```

All page content lives in `content/`, not in the templates, so content edits touch one
place and never a layout. The templates hold only section scaffolding.

**Boot script.** `layouts/partials/head.html` inlines a two-line classic script that swaps
`html.no-js` for `html.js` (or `html.reduce`). It must stay inline and classic: the reveal
animation is gated on the `js` class, so a deferred swap would paint the content visible,
then hide it, then reveal it.

**Dependency policy.** GSAP, Lenis and Video.js are vendored into `assets/vendor/` and served
from the site root. The site contacts no third-party origin at runtime: no CDN, no font
service, no analytics. GSAP and Lenis are used only for scroll-linked motion. The code path
is guarded by `if (window.gsap && window.ScrollTrigger && !REDUCE)` with an `else` branch
that restores every hidden element. No feature is exclusive to the animated path. Video.js
drives the video players, and the player markup stands without it: the script branch is
guarded by `if (window.videojs)` and the fallback applies the same behaviour to the plain
`<video>` element.

**Section list.** The order of the sections, their titles and whether they appear in the
header nav are declared once, in the `sections` list in `content/_index.md` front matter.
`layouts/index.html` ranges it and renders each section partial by name, passing the
section index to the partial; `layouts/partials/nav.html` and `layouts/partials/mnav.html`
read the same list for the header nav and the mobile index. The page body, the desktop nav
and the mobile index therefore cannot drift apart, and the counter in each section's kick
line is the position in that list.

**Languages.** The site is published twice: English at `/en/` and Thai at `/th/`, each with
its own home page, its own content and its own copy of the assets. The translations live
beside their English originals and carry the language key in the file name, so
`content/sections/about.md` and `content/sections/about.th.md` are one page in two
languages and share a logical path. Hugo has no content fallback, so a page that is not
translated is simply absent from that language's site.

**The language chooser.** The root of the site is not a page of the site: it is a static
chooser that reads `navigator.languages` and sends the visitor to `/th/` when the browser
asked for Thai and to `/en/` otherwise. GitHub Pages cannot read the `Accept-Language`
header per request, so this is the client-side equivalent of the same signal. The chooser
carries a one-second meta refresh to the English page so that a visitor without scripting,
and any crawler that follows it, still reaches the content. It is `noindex`, and each
language page declares the other with `hreflang`.

**Script loading.** All four scripts in `layouts/partials/scripts.html` carry `defer`.
`defer` preserves document order for execution, so GSAP, ScrollTrigger and Lenis still run
before `app.js` and the `window.gsap` guard still holds. It is what keeps the three vendor
scripts off the parser's critical path. The boot script in `head.html` is the exception
and stays inline and classic, for the reason given above.

## 6. Design system

### 6.1 Colour

| Token | Value | Use |
|---|---|---|
| `--bg` | `#09090A` | Page background, `theme-color` |
| `--panel` | `#141416` | Cards, chips, input fills |
| `--bone` | `#ECEAE4` | Primary text, settled matrix dots |
| `--smoke` | `#8B8B90` | Secondary text, muted labels |
| `--dim` | `#3A3A3F` | Hairlines, inactive borders, stroked card numerals |
| `--acid` | `#D4FF3F` | Accent, active matrix dots, selection, focus ring |

Acid is the single accent. It appears on: section markers, active filter buttons, focused
elements, the hero headline verb, card hover fill, the contact magnetic button, the matrix
dots while unsettled, the custom cursor.

### 6.2 Typography

Two families, both self-hosted from `assets/vendor/fonts/` as subsetted woff2 (latin and
latin-ext), preloaded and served with `font-display: swap`. No font service is contacted.

| Role | Family | Usage |
|---|---|---|
| Display | Big Shoulders Display, 400–900 | All headings, stat numerals, section numerals, card titles |
| Body | Familjen Grotesk, 400–600 | Paragraphs, nav links, buttons, chips |

Rules: display type is uppercase with `line-height` between 0.8 and 0.95 and tight tracking
(`-0.005em` to `-0.02em`). Body copy is 15–17px at `line-height:1.5`, colour `--smoke`
unless it is the lead paragraph of a block, which uses `--bone`.

### 6.3 Spacing and layout

- Page gutter is `--pad: clamp(20px, 3.334vw, 48px)`.
- Section top padding is `clamp(90px, 11vw, 170px)`.
- Grid: 12 columns for the manifesto and contact rows; 3 columns for skill cards and
  process steps; 4 columns for stats.

### 6.3a Thai line heights

The display face carries no Thai glyphs, so Thai text is set in the browser's fallback
font, and Thai puts vowel and tone marks above and below the consonants. The tight line
heights the Latin type wants clip those marks, and they bleed into the line above.

Every line height that is too tight for the script therefore has a Thai version: the body
text goes to 1.7, the display headings to 1.32, the statement to 1.5, the card titles to
1.3 and the smaller labels to 1.45.

**The language hook.** The body carries the language of the page as a class, taken from the
language key: `en`, `th`, or whatever the next language is called. Style that belongs to
one language only goes under `body.th` or `body.en`, and the Thai line heights above are
written that way. A new language needs no template change: the class follows the
configuration. The `lang` attribute stays on the `<html>` element, where it belongs, for
assistive technology and for the browser's own font selection.

### 6.3b The video player theme

The Video.js control bar is themed to the site rather than left at the library default:
the panel background with a `--dim` top rule, acid for the played progress and the volume
level, `--smoke` for the time readout set in the display face like the other numerals on
the page, square corners throughout, and the round knob Video.js draws at the end of the
progress bar dropped in favour of the acid fill. The time readout is not shown at all:
the bar carries the play button, the volume and the progress, and the running time is
noise on a portfolio card. The play button is an acid square with
the glyph in the background colour, and it stays acid in every state, hover and focus
included, so the pointer over it never changes it. The control bar stays visible instead
of fading out on idle.

Video.js renders the time tooltip twice, once inside the played range and once in the
cursor readout, and on hover both appear at once. The range copy is dropped and the
cursor copy is themed: the panel background, a `--dim` border, `--bone` text in the
display face, square corners.

The rules are scoped `.vp .video-js .vjs-*` rather than `.vp .vjs-*`: the vendor
stylesheet loads after the site stylesheet, so the extra class is what keeps the site
theme winning on specificity rather than on source order.

Two of the rules carry `!important`, and they are the two the vendor stylesheet cannot
be outranked on specificity alone:

- **The big play button.** The vendor has its own `:hover` and `:focus` rules for it,
  and the hover rule ties with the theme's resting rule, so the vendor won on source
  order and the button turned its translucent grey on hover. `!important` on the
  background and the colour is what makes it acid in every state.
- **The duplicate time tooltip.** The vendor shows the tooltip on hover with a rule
  that outranks the theme's `display:none` on specificity.

The controls keep the vendor's own width and height. The mute control holds the volume
slider, and forcing a width on it throws the speaker out of centre. The volume panel is
left transparent for the same reason: Video.js uses it as the wrapper around the mute
button, so any background on it draws a box around the speaker.

### 6.4 Motion

One easing curve throughout: `--ease: cubic-bezier(.16, 1, .3, 1)`. Durations 0.25–0.8s
for state changes, 1.2–1.6s for entrance animations. Nothing loops except the scroll
drip indicator and the matrix simulation.

## 7. Page structure

### 7.1 Hero

Full viewport (`height: 100svh`, `min-height: 640px`).

- **Canvas** `#dots` — the dot-matrix rendering of the `FRANKLIN MEDIA` wordmark.
  `aria-hidden="true"`; the real heading is an `sr-only` `<h1>`.
- **Meta row** at the bottom: lead headline (`An AI engineer who builds what he ships`,
  with "builds" in acid), one paragraph on AI work, one paragraph on location and
  experience, and a scroll indicator with a looping acid drip.

The matrix is the brand statement and the primary visual. It must not be removed in favour
of static type.

### 7.2 About `#about`

- Section marker: `01 About` with an acid square.
- **Statement** — a large lead paragraph whose words illuminate from `--dim` to `--bone`
  as it passes through the viewport; the word beginning "craft" lights in `--acid`.
- **Prose** — two paragraphs, the first in `--bone`, the second in `--smoke`.
- **Chip list** — 15 square-cornered skill tags summarising the stack.
- **Stats** — three count-up figures: 100% contract success rate, 20+ years engineering, 17
  contracts completed. The hours-logged figure was removed; it measured billable time
  rather than capability.

### 7.3 Skills `#skills`

Heading `The full toolkit`, with a live count of shown skills against the 24 total.

**Filter bar.** One button per category plus `All`, each showing its count. The active
button is acid-filled with `aria-pressed="true"`. A search field filters on name, blurb and
tag, case-insensitively. Category and search combine: a skill must satisfy both.

**Layout.** Skills are grouped by category under a rule-separated heading that carries the
group's visible count. Three cards per row on desktop.

**Card.** Tag (acid, uppercase), name (display type), one-sentence blurb in `--smoke`.

**Empty state.** "No skills match that search." shown when the combined filter yields
nothing.

### 7.4 Work `#work`

Heading `Work that stayed shipped`, with a live `NN / 06` progress counter.

Six engagement cards on a horizontal track. On desktop the track is pinned for the length
of its scroll distance and translated horizontally; the counter tracks the visible
position. Each card carries a type, title, date range, a hidden-until-hover description,
and square-cornered technology tags, plus a large stroked ordinal.

Card data:

| # | Type | Title | Period |
|---|---|---|---|
| 01 | Full Stack | SQL Server, .NET & React | Mar 2019 – Feb 2026 |
| 02 | AI Systems | Model integration & training | Current |
| 03 | Azure | Service Bus, cache, SignalR | Dec 2013 – Sep 2014 |
| 04 | Azure AD | Premium identity platform | May 2015 – Jan 2016 |
| 05 | Migration | Two ASP.NET sites, zero downtime | Mar 2017 – Mar 2018 |
| 06 | Lead | Backend and frontend developer | Jun 2015 – Feb 2017 |

Cards 01 and 02 are the current and flagship engagements and carry the most weight in the
page order. The cards are rendered at build time, so there is no `<noscript>` list: with
scripting off, all six cards are in the document and reachable.

### 7.5 Examples `#examples`

Heading `Portfolio Examples`, with one card per example. Each card carries a video
player, the example title and a one-line blurb.

The row is justified. Every frame has the same height and the width follows from the
ratio the example asks for, so a portrait clip sits narrow next to a landscape one
instead of stretching the row. The card is as wide as its frame, or 240px where the
frame is narrower, so the text still has a column to sit in. Below 900px the cards go
full width and the frame follows the ratio at that width.

The cards are rendered from `content/examples/`, one file per example. The default mode
is click to play: the poster is shown with the Video.js control bar and the visitor
starts the clip. The mode is per example, so an entry can autoplay or play on hover
instead.

One example ships as a placeholder, pointing at the `jaws` clip. The section holds no
real work until the content files are replaced.

### 7.6 Process `#process`

Three steps — Orchestrate, Observe, Ship — each with a numeral, a body paragraph naming
the specific tooling, and a tag line. Below them, a manifesto pairing a large statement
with a supporting paragraph. The stance: the model is a component, not the product.

### 7.7 Contact `#contact`

Closing headline `Let's build something solid`, with "solid" in acid. Contact block: an
availability paragraph, the GitHub address as the primary link, a circular acid
"Open GitHub" button, a footer with the name and a back-to-top link.

GitHub is the only contact channel. Any addition must not displace it.

## 8. Data model

Content lives in `content/`, one file per item, and is read by the templates at build time.

**Skills** — `content/skills/<slug>.md`, 24 files. Front matter carries `title` (the skill
name), `group` (the category id), `tag` (the label shown on the card and matched by
search), `blurb` and `weight` (the order within the group). The five groups and their
order are declared in `content/skills/_index.md` under `groups`.

The category id and the card tag are different things: the `data` group is labelled
"Data & Messaging" but its cards carry the tags `Data` and `Messaging`.

**Engagements** — `content/engagements/<slug>.md`, 6 files. Front matter carries `title`,
`type`, `period`, `description`, `tags` (the technology tags) and `weight`.

**Section list** — `content/_index.md` front matter carries `sections`, a list of
`{id, title, nav}`. `id` names the section partial and its content page
(`/sections/<id>`), `title` is the label in the header nav and the mobile index, and
`nav` says whether the entry appears in the header nav. The list is the single
declaration of the page order: the page body, the header nav and the mobile index are
all rendered from it, and the counter in each section's kick line is the position in
the list.

**Sections** — `content/sections/<name>.md`, 7 files, each with a `.th.md` translation
beside it. Front matter carries the structured
copy for that section — the hero lead, the about statement, chips, stats, the process
steps, the manifesto — and the body holds the prose paragraphs that are wrapped by an
element able to carry the `.rv` reveal class.

Escaping is the template's job: Hugo escapes what it renders, so the hand-written `esc()`
helper that used to wrap the two inline data arrays is gone. Text that is meant to carry
inline markup — the hero lead, the manifesto statement, the contact headline — is passed
through `safeHTML` and is author-controlled.

**Examples** — `content/examples/<slug>.md`, one file per example. Front matter carries
`title`, `blurb`, `video` (the path of the video file), `poster` (the path of the poster
image), an optional `mode` (`click`, `autoplay` or `hover`, default `click`), an optional
`aspect` (the frame ratio, `"16:9"` by default) and an optional `captions` path. The
files are not rendered as pages.

**Translations** — a content file carries its language in the file name: `about.md` is
English, `about.th.md` is Thai. The logical path is the same for both, so the templates
that look a page up by path (`site.GetPage "/sections/about"`) find the version for the
language being built. The interface strings live in `i18n/<lang>.toml` and are read with
`T`; the copy that carries the argument lives in the content.

**Skill search.** Each rendered card carries `data-search`, the lowercased concatenation of
name, blurb and tag, so the filter compares one string instead of three.

## 9. Behaviour

### 9.1 Dot-matrix hero

The matrix is built once per width change and animated continuously while visible.

**Construction.** The brand logo is the source, not type. `logo.svg` is fetched, its
`aria-label="TM"` path is removed, and the result is rasterised into an offscreen canvas
and sampled on a grid to produce dot positions, so the dots follow the logo's own
letterforms. Desktop: 8px grid, 2.2px radius. Mobile (under 760px): 5px grid, 1.5px
radius. The logo is a wide lockup, so it takes the width and gives back the height:
desktop spans `width - 96` from `48px` and starts at `10%` of canvas height; mobile spans
`width - 40` from `20px` and starts at `30%` of canvas height.

**The word gap is halved.** The artwork's own lockup leaves a wide band between the
`FRANKLIN` row and the `MEDIA` row, wider than the stacked name it replaced. Both words
are one path in the SVG, so the split is measured on the raster rather than in the
artwork: the largest empty band with ink above and below it is the word gap, and the
lower word is blitted up over half of it. Measured at 1958px wide: 82px of gap before,
44px after.

**Why the ™ is dropped.** The ™ is a path of its own in the SVG, and an 8px dot grid
cannot resolve a mark that small — it samples as scattered specks beside the `A` of
`MEDIA`. The path is removed before rasterising, so the matrix carries the wordmark
alone. The nav header still uses the untouched `logo.svg` file, so the ™ is intact there.

**Fallback.** The name `DANIEL / FRANKLIN` set in Big Shoulders Display 900 is used when
the logo cannot be fetched or decoded, so the matrix is never empty.

**Animation.** Each dot has a delay derived from its x position, so the wordmark assembles
left to right. Dots ease toward their home position with damping `0.82`. A pointer within
130px (60px mobile) pushes dots away radially. A dot more than 6px from home renders acid;
otherwise bone.

**Visibility.** An `IntersectionObserver` stops the animation frame when the canvas leaves
the viewport and restarts it when it returns.

**Reduced motion.** No animation loop. Dots are drawn once at their home positions.

**Resize.** Debounced 200ms. Rebuild only when the canvas width actually changed, so a
mobile browser's address-bar resize does not rebuild the matrix.

### 9.2 Navigation header

The header is fixed, transparent, and uses `mix-blend-mode: difference` over the hero so
it reads as part of the artwork. As it passes over body content it takes a solid backing
(`--bg` at 88% opacity with a 12px backdrop blur) and switches to `--bone` text.

**Critical constraint.** `mix-blend-mode: difference` inverts whatever is behind it. The
hero's bone dots passing behind the white logo would be inverted through the wordmark and
destroy it. The nav therefore must drop its blend *before* the matrix reaches the header.

The matrix build publishes its topmost ink row in canvas pixels. The nav computes its
switch point as:

```
navSolidAt = max(0, min(40, inkTop - logoBottom - 8))
```

where `logoBottom` is the logo image's viewport-relative bottom edge, measured at build
time. The 8px is a safety margin, and the `min(40, …)` keeps the original 40px ceiling so
tall viewports, where the matrix sits well below the header, keep the blend for longer.

Verified behaviour, measured on the built page with the canvas at the viewport height:

| Viewport | Matrix ink top | Blend released at |
|---|---|---|
| 1366 × 640 | 62px | scrollY 20 |
| 1366 × 768 | 78px | scrollY 40 |
| 1440 × 900 | 94px | scrollY 40 |
| 1920 × 1080 | 110px | scrollY 60 |

The text name sat 8px lower than the logo at three of those four viewports, so the blend
is now released slightly earlier. That is the safe direction: the constraint is that the
nav must drop the blend before the matrix reaches the header, and the threshold is
derived from the ink position, so it holds at any ink top.

**This logic must live outside the GSAP branch.** When the library scripts fail to load
the matrix still renders, so the blend still has to be released. The nav state is therefore a
top-level scroll listener that runs regardless of whether GSAP loaded.

### 9.3 Anchor navigation

With GSAP and Lenis present, anchor clicks are intercepted and passed to
`lenis.scrollTo(el, { offset: -navH(), duration: 1.2 })`, where `navH()` is the header's
offset height plus 14. The hash is updated with `history.replaceState`. Modified clicks
and external links are left to the browser.

Without them, `html { scroll-padding-top: 80px }` handles the offset natively. The header
is 66px tall, so 80px clears it.

### 9.4 Scroll orchestration

Lenis owns the scroll position at `lerp: 0.09`. ScrollTrigger reads Lenis rather than the
native scroll event, so scrub animations and smooth scrolling never animate the same
value. Lenis is driven from `gsap.ticker` with `lagSmoothing(0)`.

Lenis is stopped while the mobile menu overlay is open.

### 9.4a The engagement track fallback

The horizontal track is the one piece of the page that depends entirely on GSAP: it is
pinned and translated by a `ScrollTrigger` scrub. If that scrub never registers, the track
stays at `transform: none` while the pin keeps `overflow: hidden`, so the cards past the
first three sit off-screen to the right with no way to reach them by scrolling or by any
keyboard control. The content is in the DOM but inaccessible.

That happens whenever GSAP or ScrollTrigger is missing, and whenever reduced motion is
requested, because the whole scroll-effect block is guarded by
`if (window.gsap && window.ScrollTrigger && !REDUCE)`.

The fallback therefore sets `no-pin` on the root element, which stacks the track
vertically at every width, exactly as the narrow-viewport layout already does:

```js
document.documentElement.classList.add('no-pin');
```

Note that the `no-pin` fallback covers the two cases where JS is running but the pinned
scrub cannot: no GSAP, and reduced motion. The JavaScript-off case is covered separately,
by the `html.no-js` rules below.

```css
:where(html.no-pin) .pin{height:auto;display:block;overflow-x:auto}
:where(html.no-pin) .track{flex-direction:column;padding:0 var(--pad);transform:none!important;gap:16px}
```

**The JavaScript-off case.** `no-pin` is set by JavaScript, so a visitor with scripting
disabled never gets it, and the track would stay horizontal inside `.pin{overflow:hidden}`
with four of the six cards clipped and unreachable. The markup ships `class="no-js"` on
`<html>` and the inline boot script removes it as soon as it runs, so `html.no-js` matches
exactly when scripting is off. The same declarations stack the track:

```css
:where(html.no-js) .pin{height:auto;display:block;overflow-x:auto}
:where(html.no-js) .track{flex-direction:column;padding:0 var(--pad);transform:none!important;gap:16px}
```

`:where()` keeps all three rule sets — `no-pin`, `no-js` and the narrow-viewport block —
at the same specificity, so the narrow-viewport rules, which come later in the
stylesheet, take precedence at mobile widths and the layouts cannot silently diverge if
one is edited.

**The class is capability-driven, not width-driven.** It is set once, in the `else`
branch of the scroll-effect block, because whether the pinned scrub can run depends on
GSAP, ScrollTrigger and the reduced-motion preference — none of which change on resize.
A width-driven class would go stale: GSAP's `matchMedia` re-registers the pin when the
window is resized, but a class set from a width check at load time would not update, and
the pinned scrub would fight a stacked layout. Verified: resizing the GSAP path from
390px to 1440px returns the track to a row, restores the counter, and the scrub engages
again.

The `01 / 06` progress counter is hidden whenever the track is stacked, since it tracks
horizontal position and there is no horizontal position to track. This applies to the
narrow-viewport layout as well, where the counter previously read `01 / 6` while all six
cards were stacked below it.

Verified reachability of all six cards:

| Path | Track direction | Cards outside the viewport | Counter |
|---|---|---|---|
| Desktop, library scripts loaded | row, pinned | 4 by design, all reachable by scrubbing to `06` | shown |
| Desktop, library scripts blocked | column | 0 | hidden |
| Desktop, reduced motion | column | 0 | hidden |
| Desktop, scripting off | column | 0 | hidden |
| Mobile | column | 0 | hidden |

### 9.5 Reveal animations

Elements marked `.rv` start at `opacity: 0` and `translateY(40px)`. They are revealed by
`ScrollTrigger.batch` at `top 90%`, once each, with a 0.08s stagger.

**Backstop.** An element already scrolled past when the page loads can never re-cross its
trigger, so it would stay invisible forever. A scroll listener collects such elements
(`opacity: 0` and already above the viewport) and sets them visible. This covers restored
scroll positions and hash landings on load.

The backstop reads all targets first and mutates them second, so no interleaved layout is
forced.

### 9.6 Mobile menu

Below 760px the inline nav links are hidden and a toggle button appears. The overlay is a
`role="dialog" aria-modal="true"` element that covers the viewport.

Opening: sets `aria-expanded="true"`, swaps the button label to "Close", reveals the
overlay, moves focus to the first link, stops Lenis, and locks body scroll. Closing is
triggered by the toggle, by tapping any link, or by Escape, and returns focus to the
toggle button.

**Focus timing constraint.** `visibility` interpolates discretely, so an overlay still
computing as `hidden` has no focusable children and a `focus()` call against it fails
silently — no `focusin` event fires and the keyboard stays on the toggle. The overlay
therefore switches `visibility` instantly on open and delays it on close:

```css
.mnav{transition:opacity .35s var(--ease),visibility 0s linear .35s}
.mn-open .mnav{transition:opacity .35s var(--ease),visibility 0s}
```

Opening gets `visibility:visible` immediately so the links can take focus; closing holds
`visible` for the length of the fade so the overlay does not vanish mid-animation.

With that CSS in place the focus call succeeds synchronously, so it is not deferred. A
guarded retry on the next animation frame covers any engine that still computes the
overlay as hidden, and the retry is skipped if the menu has since closed — otherwise
opening and immediately closing the menu would leave focus inside a link in the fading
overlay. The close path returns focus to the toggle button, which is why the immediate
open-then-close case lands on the toggle and not on the body.

### 9.7 Custom cursor

A 12px acid dot follows the pointer at lerp `0.18`, only on devices with a hover-capable
pointer and only when reduced motion is off. Over an engagement card it expands to 88px,
inverts to the background colour and reads "Read". Hidden entirely on touch devices.

### 9.8 Skills filtering

The skill cards are rendered at build time. `renderSkills()` runs on filter click and on
every keystroke in the search field: it filters by category, then by the query, then hides
the cards that do not match. It toggles the `hidden` attribute on the card nodes and on
the group nodes, and updates the per-group count, the empty state and the `NN / 24 shown`
counter from the same pass.

Two details make that work:

- **`.sk-card[hidden]` needs an explicit rule.** `.sk-card` sets `display:flex`, which
  beats the user agent's `[hidden]` rule, so a filtered-out card would stay visible.
  `.sk-card[hidden],.sk-group[hidden]{display:none!important}` closes that. A blanket
  `[hidden]{display:none!important}` is wrong — it outranks the mobile menu's
  `.mnav{display:flex!important}` and breaks the closed overlay.
- **The filter buttons are not rebuilt.** They are rendered at build time with their
  counts, and the script only moves `aria-pressed` to the active category. Rebuilding
  them would throw away the server-computed counts.

### 9.8a The language chooser

The root of the site is a chooser, not a page of the site. It reads `navigator.languages`,
takes the first two letters of each entry, and sends the visitor to `/th/` when Thai is
among them and to `/en/` otherwise. It carries the `hreflang` links for both languages and
a one-second meta refresh to the English page, so a visitor without scripting still gets
the content. The detection runs before the page paints, so a Thai visitor never sees the
English page.

Every language page carries a switcher in the header and in the mobile menu, linking to
the other language's home page with `hreflang` and `lang` on the link.

### 9.9 Video players

One component, `layouts/partials/video-player.html`, renders every player on the site.
It takes a dict: `src`, `poster`, `mode`, `aspect`, `muted`, `controls`, `loop`,
`captions`, `label` and `class`. `layouts/shortcodes/video.html` is the markdown front door to the
same partial.

The component renders a native `<video>` element carrying `data-video`, the mode and the
muted and loop flags. `assets/js/app.js` finds those elements and drives them:

- **With Video.js loaded**, the element is handed to `videojs()` with `fluid: true`,
  `aspectRatio: '16:9'`, `controls` on in every mode, and the muting and looping the mode
  asks for. The native `controls` attribute is removed afterwards, because Video.js draws
  its own control bar. The frame is 16:9 whatever the source is, so the cards in the
  examples grid keep one shape; the video is letterboxed inside it.
- **Without Video.js**, the same behaviour is applied to the plain element: click mode
  keeps the native controls, autoplay mode mutes and plays, hover mode plays on
  `mouseenter` and pauses on `mouseleave`.

**The frame follows the ratio.** The `aspect` key sets the shape of the frame, `"16:9"`
by default, and it is passed to Video.js as its `aspectRatio` option. The component also
carries the ratio as a number in `data-video-ratio` and in a `--vp-ratio` custom
property, which the fallback path puts on the plain video element as a CSS
`aspect-ratio`, so the frame has the same shape whether or not the library loaded. The
video is letterboxed inside the frame. `layouts/partials/aspect-ratio.html` turns the
aspect string into that number.

Autoplay only works muted, so autoplay and hover modes are muted and looping by default.
Hover mode also plays on `focusin` and pauses on `focusout`, so the keyboard reaches the
clip.

Reduced motion turns the modes that move on their own into click to play: no autoplay, no
play on hover, the poster stays. The control bar is on in every mode and stays visible, so
a clip that starts by itself can always be paused.

Video.js is fetched only on pages that hold a player. The player partial sets
`hasVideo` in the page store and `layouts/partials/scripts.html` includes the script
only then. It is deferred, so it never blocks parsing.

## 10. Accessibility

| Requirement | Implementation |
|---|---|
| Skip link | `.skip`, visible on focus, targets `#content` |
| Page heading | `sr-only` `<h1>`; the canvas is `aria-hidden` |
| Focus visibility | `:focus-visible` — 2px acid outline, 3px offset, on every interactive element |
| Filter state | `aria-pressed` on each filter button, `role="group"` with a label |
| Search label | `sr-only` `<label for="search">` |
| Menu semantics | `aria-expanded`, `aria-controls`, `aria-label` on the toggle; `role="dialog"`, `aria-modal` on the overlay |
| Focus management | Focus moves into the menu on open, returns to the toggle on close |
| Reduced motion | All animation disabled; every `.rv` element forced visible; matrix drawn once |
| Selection | `--acid` background with `--bg` text |
| Video | A player is a native `<video>` with an `aria-label`; the fallback text inside the element links to the file |
| Moving video | Autoplay and hover modes are muted, and reduced motion turns both into click to play. The control bar is always visible, so a moving clip can be paused |
| Language | The switcher link carries `hreflang` and `lang`; the pages carry `lang` on `<html>` |
| Text contrast | `--bone` on `--bg` is 16.5:1; `--smoke` on `--bg` is 5.9:1; `--bone` on `--panel` is 15.3:1; `--smoke` on `--panel` is 5.4:1. All four text pairs pass AA at body size. This covers text only — the non-text contrast of control borders is a separate criterion and is not fully met; see section 16 |

## 11. Responsive rules

| Breakpoint | Change |
|---|---|
| ≤ 900px | Skill cards to 2 columns; stats to 2 columns with a 40px row gap; prose to a single column; process steps stack; manifesto and contact rows collapse to one column; search field full width |
| ≤ 660px | The example grid drops to one column: it is `repeat(auto-fit, minmax(320px, 1fr))` |
| ≤ 760px | Inline nav links hidden, menu toggle shown; hero becomes `88svh` with `min-height: 560px`; hero meta becomes a single column; scroll indicator hidden; work track becomes a vertical stack with card descriptions always visible; skill cards to 1 column; work progress counter hidden |
| ≥ 761px | Horizontal pinned track and the desktop menu treatment |

The work track stacks vertically in two circumstances — a viewport of 760px or less, and
the `no-pin` fallback when GSAP is absent or reduced motion is requested — and the
progress counter is hidden in both, since it tracks a horizontal position that does not
exist. In the pinned layout the counter is meaningful and stays. See section 9.4a.

The mobile work track is a vertical scroll, not a horizontal one. The pinned behaviour is
registered through `gsap.matchMedia('(min-width:761px)')` so it is torn down and rebuilt on
breakpoint change rather than left active.

## 12. Performance

- One HTML document. The only render-blocking asset is the self-hosted font stylesheet.
- Every script is `defer`, so none of them block parsing.
- The matrix samples the canvas once per resize, not per frame.
- The animation loop stops when the canvas is off-screen.
- `devicePixelRatio` is capped at 2.
- Scroll and pointer listeners are passive where the event does not need to prevent default.
- The custom cursor uses a single `requestAnimationFrame` loop shared by all listeners.
- Video.js is 687 KB and is fetched only on pages that hold a player. It is `defer`red, so
  it never blocks parsing.
- The Video.js stylesheet is loaded without blocking render and carries its icon font
  inline as a data URI, so the control bar costs no font request.
- Players use `preload="metadata"`, so the browser does not pull the whole video before
  the visitor asks for it.
- The static files are published once per language, so the site root holds a copy of each
  of them as well as `/en/` and `/th/`. The example video is a placeholder and is the
  largest of them; a real media set should be sized with that in mind.

## 13. SEO and social

- Canonical URL `https://franklinmedia.io/`.
- Title: `Daniel Franklin — AI Systems & Full-Stack Engineer`.
- Description, Open Graph and Twitter card metadata with a 1200x630 image.
- `og:locale` is `en_GB`.
- `theme-color` is `#09090A`, matching the page background.

## 14. Deployment

The live domain is served by **`FranklinMedia/franklinmedia.github.io`**, which holds this
repository's Hugo source (`CNAME` = `franklinmedia.io`). `.github/workflows/pages.yml`
builds the site with Hugo and publishes `public/` through GitHub Pages.

Publishing is a push to `main`. The Pages build source must be set to **GitHub Actions**
(once, in repository settings) rather than the legacy branch-and-path source, because the
built site is no longer committed to the repository root.

```sh
hugo                    # builds into public/
hugo server             # local preview on :1313
```

The workflow pins Hugo `0.170.1` and does not override `baseURL`, so the canonical and
Open Graph URLs stay on `franklinmedia.io` rather than the `*.pages.dev` preview domain.

Locally, `python3 -m http.server 8099` inside `public/` serves the built site, which is
how the checks in section 15 are run.

## 15. Verification

Build and serve:

```sh
hugo
python3 -m http.server 8099 --directory public
```

Checks that must pass before any change is considered done:

1. **Library-blocked render.** Block the local library scripts (`/vendor/js/*.js`), which
   is the equivalent of the old no-CDN path: the libraries now ship with the site, so the
   fallback is reached by failing those three requests. All 24 skill
   cards, 6 work cards, 3 process steps and 4 stats render, the logo loads, the nav takes
   its solid backing on scroll, and there are no console errors. All 6 work cards must be
   **reachable**, not merely present in the DOM: laid out in the stacked track, with
   their descriptions visible and none sitting outside the viewport. DOM presence alone
   does not prove this — a horizontal track inside `overflow: hidden` keeps every card in
   the DOM while stranding the ones past the first three.
2. **Scripting-off render.** With JavaScript disabled, all 24 skill cards, all 6 work
   cards, the 6 filter buttons, the 3 process steps and the 4 stats are in the document
   and visible, and the work track is stacked with every card laid out inside the
   viewport. This is the case the build exists to cover: the cards are rendered at build
   time, so nothing is missing and nothing is stranded.
3. **Logo integrity.** At 1280x620, scroll to 40px. The logo is clean white, with no
   inverted dots punching through the wordmark.
4. **Blend release.** The nav's `mix-blend-mode` is `difference` at scroll 0 and `normal`
   once scrolled, on every viewport from 1366x640 to 1920x1080.
5. **Filter.** Searching `kafka` yields 1 card; clearing it restores 24.
6. **Anchor offsets.** Clicking each nav anchor lands the section heading below the header
   with the header not overlapping it.
7. **Reduced motion.** With `prefers-reduced-motion: reduce` emulated, no animation runs
   and every `.rv` element is visible. The work track must stack and all 6 cards must be
   reachable.
8. **Mobile.** At 390x844, the menu toggle opens an overlay, focus lands on the first
   link, Escape closes it, and the work cards stack vertically. Load the page cold in a
   fresh tab: the overlay's `visibility` must flip instantly on open, otherwise the links
   have no focusable children and `focus()` fails silently, leaving the keyboard on the
   toggle with no error in the console.

9. **Video player.** With Video.js loaded, the player element carries the Video.js
   classes and the control bar is present, and the poster is shown. With
   `/vendor/js/video.min.*.js` blocked, the native `controls` attribute is still on the
   element, the clip is still playable and the console is clean.
10. **Section list.** The page body, the header nav and the mobile index list the same
    sections in the same order, the kick counters match the mobile index numbers, and
    changing the order in `content/_index.md` moves all three together.

**Parity check.** The pre-Hugo site and the Hugo build must agree on every observable
value above, except for the deliberate differences: the cards exist with scripting off,
the `<noscript>` list is gone, and the filtered-out cards are hidden rather than removed
from the DOM.

## 16. Known limitations

### Accessibility gaps

- **Non-text contrast on control borders is below WCAG 1.4.11.** The resting border of the
  filter buttons and the search input is `--dim` (`#3A3A3F`), and both pairings fall
  short of the 3:1 that 1.4.11 requires for the visual boundary of a user interface
  component:
  - Filter buttons: the button background is transparent, so the ring sits on `--bg`
    (`#09090A`) — **1.76:1**.
  - Search input: the input carries its own `--panel` (`#141416`) background — **1.63:1**.

  Only the resting state fails. The hover and focus states swap the ring to `--acid`
  (17.2:1 on `--bg`, 15.9:1 on `--panel`), and the pressed filter button is acid-filled.
  This is a 1.4.11 edge rather than a hard failure, because both controls remain
  identifiable by their text labels and the input by its placeholder — the border is
  reinforcing, not the sole means of identification. The `--dim` group rules, card ordinal
  strokes and the scroll indicator track are decorative rather than component boundaries
  and are out of scope for 1.4.11. The fix is to raise the resting border to `--smoke`
  (5.4:1 on `--panel`) or to lighten `--dim`, at the cost of a heavier resting appearance.
- **The count numeral on the pressed filter button fails WCAG 1.4.3.** The count inside an
  active filter button is `rgba(9,9,10,.55)` over the `--acid` fill, which composites to
  `#647822` on `#D4FF3F` — **4.27:1**, against the 4.5:1 that 1.4.3 requires for 15px bold
  text. Measured by Lighthouse 13.5.0 against the live site on 2026-12-02. The label text
  beside it is `--bg` on `--acid` and passes; only the numeral fails. The fix is to darken
  the numeral, at the cost of a less muted count on the active button.
- **The menu overlay has no focus trap.** It is marked `role="dialog"` with
  `aria-modal="true"`, but nothing constrains Tab to the overlay. Focus enters on the
  first link, walks the five section links and the two footer links, then continues into
  the page behind the overlay — landing on the skills filter buttons, which are visually
  covered by the overlay but still focusable. `aria-modal="true"` tells assistive
  technology that content outside the dialog is inert, which is not true here. A `keydown`
  handler on the overlay that wraps Tab from the last focusable element back to the first,
  and Shift+Tab from the first back to the last, would make the declared semantics
  accurate.

### Content and markup gaps

- **Engagement cards are not clickable.** The custom cursor shows "Read" over them and
  they carry `cursor: pointer`, but they are `<article>` elements with no link target, so
  the affordance promises something that does not happen. Either give each card a
  destination or remove the pointer and the cursor label.
- **`esc()` does not escape apostrophes.** Gone with the inline data arrays; Hugo escapes
  what it renders, and the text that carries inline markup is author-controlled.
- **Filter button accessible names** are `"Label, N skills"` while the visible text is
  `"Label N"`. The visible label is contained in the accessible name, so this satisfies
  WCAG 2.5.3, but the two forms differ.
- **The desktop nav has no About link.** The mobile menu has five entries including
  About; the desktop header has four and omits it, since About is the first section below
  the fold. Not a defect, but the two navigations are not equivalent.

### Video gaps

- **The examples section ships placeholder content.** One entry, "Placeholder clip",
  points at the `jaws` file. The section reads as empty of real work until the content
  files are replaced.
- **No captions ship.** The component takes a `captions` path and renders a `<track>`, but
  no `.vtt` file is in the repository, so the videos have no captions. A video with
  meaning and no captions fails WCAG 1.2.2.
- **The example video is one H.264 MP4 with no alternative.** `jaws.mp4` is H.264 at
  720x1280 with a FLAC audio track in an MP4 container. There is no WebM or AV1
  alternative, so the clip will not play in a browser without H.264 support, and Safari
  may not decode the FLAC audio.

### Resolved by the build

- **The scripting-off gap is closed.** Before the Hugo build, a visitor without
  JavaScript saw no skill cards, no engagement cards and no filter buttons — the whole
  grid was assembled by the inline script. The cards are now rendered at build time, so
  with scripting off the page shows all 24 skills, all 6 engagements and the filter bar,
  and the engagement track stacks instead of clipping four of its cards.
- **The site no longer depends on a third-party origin.** GSAP, ScrollTrigger and Lenis
  are vendored into `assets/vendor/js/`, and Big Shoulders Display and Familjen Grotesk
  are self-hosted as subsetted woff2 in `assets/vendor/fonts/`. A blocked font request
  used to fall back to Arial Narrow / Impact for the display face, which changed the hero
  matrix layout because the matrix measures the fallback font's text. That failure mode
  is gone: the served fonts are the site’s own files.

### Deployment gaps

- **The English URL moves.** The site root used to serve the English page. It now serves
  the language chooser and the English page lives at `/en/`. The chooser redirects every
  visitor, and the `hreflang` links point at both, but search engines will treat `/` and
  `/en/` as two URLs until they re-index. The old URL is not a 301 to `/en/`, because the
  root has to stay the chooser for the Thai detection to work.

- **The social card depends on an absolute URL** and is a 404 on any host other than
  `franklinmedia.io` unless `og.png` is served from that domain's root.

## 17. Change constraints

- **Never reintroduce a third-party origin.** Libraries and fonts are vendored in the
  repository and served from the site root. A CDN link, a font service link or an
  analytics beacon all break the guarantee that the site renders identically offline
  and behind a strict CSP.
- **Never place the hero matrix behind a blended header.** If the header's blend mode
  changes, the nav switch point must be re-derived from the matrix ink position.
- **Never let a GSAP-only feature be the only path to content.** Every `.rv` element needs
  a visible fallback.
- **Any new GSAP-dependent layout needs a `no-pin` fallback.** The engagement track is
  clipped by `overflow: hidden` unless the scrub registers, so a layout that depends on
  GSAP to position content must stack instead when `no-pin` is set. The `no-pin` class is
  added once, in the `else` branch of the scroll-effect block, and covers every path where
  GSAP, ScrollTrigger or reduced motion is absent.
- **Write the `no-pin` rules with `:where()` wrapping the class only.** The correct form
  is `:where(html.no-pin) .card .ds`. Wrapping the whole selector instead,
  `html.no-pin :where(.card .ds)`, zeroes the descendant's specificity as well: the rule
  lands at 0,1,1, falls below the base `.card .ds` at 0,2,0, and the card descriptions
  collapse back to `max-height: 0`. A bare `html.no-pin .card .ds` at 0,3,1 does beat
  the base rule, but it also outranks the narrow-viewport `.card .ds`, so the two layouts
  diverge the moment either is edited. `:where(html.no-pin)` sits at 0,2,0 — level with
  both — so the later narrow-viewport rules win at mobile widths and the base rule's
  `max-height: 0` is overridden by source order in the stacked paths.
- **Never make Video.js required.** The player component must keep working when the
  script is blocked: the native `<video>` carries the poster and the controls, and the
  modes are applied to it directly.
- **Keep the section list in `content/_index.md`.** The page body, the header nav and the
  mobile index are rendered from it. Adding a section means adding one entry there and
  one partial; the counters follow.
- **Never let a language lose a page.** Hugo does not fall back to another language, so
  every content file needs its `.th.md` translation beside it. A missing translation is a
  hole in the Thai site, not an English section in it.
- **Keep the content in `content/`.** Templates hold scaffolding only: copy lives in
  `content/sections/`, `content/skills/`, `content/engagements/` and `content/examples/`,
  and every edit to it is a front matter or body edit, never a template edit.
- **Never give a content page a rendered output.** The skill, engagement, example and
  section files carry `build: { render: never }` in front matter, so they stay out of the published
  output while remaining in the site collections the templates read. `build: { list:
  never }` must not be used on them: it removes them from the collections and the page
  goes blank.
- **Keep the boot script inline and classic.** The `html.no-js` to `html.js` swap is in
  `layouts/partials/head.html` as an inline script. Moving it into the fingerprinted
  bundle would defer it, and the reveal gate is keyed on the `js` class.
- **Hugo has no paragraph render hook.** A paragraph cannot be given a class from a
  markdown body. Prose that needs the `.rv` reveal class — the hero paragraphs, the
  manifesto paragraph, the contact paragraph — is therefore front matter fields rendered
  by the template. Prose whose wrapper carries the class, such as the two about
  paragraphs, can stay in the body.
- **Preserve the nav height at 66px.** The header height feeds `navH()` for Lenis scroll
  offsets and the 80px `scroll-padding-top` for the no-CDN path. Changing the logo height
  without updating both breaks anchor alignment.
- **The overlay's open state must keep `visibility` switching instantly.** The open state
  uses `transition: opacity .35s var(--ease), visibility 0s` while the closed state uses
  `visibility 0s linear .35s` — visibility flips at once on open and is delayed on close.
  Restoring `visibility .35s` on the open state re-breaks focus entry silently, with no
  console error and no visible symptom: the overlay opens and looks correct, but the
  keyboard stays on the toggle button and the first link is never reachable. Do not
  collapse the two states into a single shared duration.
- **If `aria-modal="true"` stays on the overlay, the overlay needs a focus trap.** The
  attribute currently overstates the behaviour, since Tab escapes into the page behind.
  Either add the trap, set `inert` on `#content` while the menu is open, or drop
  `aria-modal` and `role="dialog"`.

## 18. Verification record

Every check in section 15 was run against the site in the state documented by this
specification, across viewports 1280x620, 1366x640, 1366x768, 1440x900, 1920x1080 and
390x844.

| Check | Result |
|---|---|
| No-CDN render | 24 cards, 6 work cards, 3 steps, 4 stats, logo loaded, all `.rv` visible, nav solid on scroll, all 6 work cards laid out and reachable with descriptions visible, 0 console errors |
| Vendored dependencies | 11 requests, all to the site’s own origin; 0 external requests; 0 console errors; 0 failed requests; `window.gsap`, `window.ScrollTrigger` and `window.Lenis` all present; `html` class `js lenis`; 24 cards, 6 work cards, 3 steps, 4 stats; both font families loaded; card, work-card, step and stat counts, `hiddenRv` count and `htmlClass` identical to the pre-vendoring build |
| Scripting-off render | 24 skill cards, 6 work cards and 6 filter buttons in the document and visible; work track stacked, 0 cards outside the viewport; no `<noscript>` duplicate |
| Logo integrity | The wordmark renders clean white with no inverted dots at scrollY 40; the nav blend is `normal`. The dot matrix now renders the same wordmark, and at 1440x900 no matrix dots overlap the logo's glyph area at scrollY 40; at 1366x640 and 1366x768 a few dozen dots sit behind the solid logo rather than inverting it, which is the point of releasing the blend early |
| Dot-matrix wordmark | The matrix renders the `FRANKLIN MEDIA` wordmark sampled from `logo.svg` with the ™ path removed. 3596 dots at 1440x900 (3230 at 1366x768, 3271 at 1366x640, 6888 at 1920x1080); ink top 62px, 78px, 94px and 110px respectively. The logo's own letterforms are legible, and no ™ specks remain |
| Word gap halved | The gap between the `FRANKLIN` row and the `MEDIA` row is 82px before the shift and 44px after, measured on the rendered page at 1958px wide. Both words stay fully legible and neither row overlaps the other |
| Blend release | `difference` at scroll 0, `normal` once scrolled, across all four desktop viewports |
| Filter | `kafka` → 1 card, counter `01`; cleared → 24 cards, counter `24`; category `ai` → 6 cards, counter `06`; no match → 0 cards with the empty state shown |
| Parity against the pre-Hugo site | Every measured value identical across five paths (libraries loaded, libraries blocked, reduced motion, mobile, and the filter and search states): card counts, group counts, filter button count and `aria-pressed`, visible card counts, the `sk-n` counter, the track direction, cards outside the viewport, `htmlClass`, ScrollTrigger registrations, menu focus behaviour and console errors. The only differences are the intended ones: the cards exist with scripting off, the `<noscript>` list is gone, and filtered-out cards are hidden rather than removed from the DOM |
| Anchor offsets | All four desktop nav links land the section top at 80px, clearing the 66px header; hash updated |
| Reduced motion | `reduce` class applied, all 31 statement words lit, no Lenis instance, all `.rv` visible, custom cursor at `opacity: 0` |
| Mobile | Menu toggle opens the overlay, focus lands on the first menu link, Tab advances to the second, Escape closes it and returns focus to the toggle; work cards stack vertically with descriptions always visible |
| Card hover | Cursor expands to 88px reading "Read"; card description expands to 220px at full opacity |
| Deferred script loading | All four scripts carry `defer`. Rendered DOM diffed against the pre-change build in headless Chromium: identical apart from the CSS fingerprint hash and the three added `defer` attributes. Every inline style GSAP wrote is byte-identical. `html` class `js lenis`, `no-pin` absent, `#say` split into 33 word spans, `#sk-n` reads `24`, 0 console errors |

The engagement track's reachability was checked across four paths, since the pinned
layout is the one feature that depends entirely on GSAP:

| Path | Track | Cards outside the viewport | Descriptions | Counter |
|---|---|---|---|---|
| Desktop, library scripts loaded | row, pinned | 4 by design; scrubbing to the end brings card 06 fully into view and the counter reads `06` | collapsed until hover | shown |
| Desktop, library scripts blocked | column | 0 | visible | hidden |
| Desktop, reduced motion | column | 0 | visible | hidden |
| Desktop, scripting off | column | 0 | visible | hidden |
| Mobile | column | 0 | visible | hidden |

Two resize cases were checked as well, since a capability-driven class could go stale if
it were set from a width check at load time:

| Case | Result |
|---|---|
| GSAP path resized 390px → 1440px | The track returns to a row, the counter returns, and the scrub engages again. No `no-pin` class is ever set on this path |
| Library-blocked path resized 390px → 1440px → 500px | The class persists, the track stays stacked, and all 6 cards stay reachable |

The menu focus behaviour was verified on a **cold page load** in a fresh tab, not a warm
one, since the original defect only reproduced on a cold load. All four behaviours were
checked both with the libraries loaded and with GSAP and Lenis stripped:

| Behaviour | Libraries loaded | Libraries blocked |
|---|---|---|
| Open moves focus to the first menu link | pass | pass |
| Tab advances to the second menu link | pass | pass |
| Escape closes and returns focus to the toggle | pass | pass |
| Open then immediately close returns focus to the toggle | pass | pass |

Three gaps were measured on the build described here and are recorded in section 16 rather
than fixed here, since fixing them changes the visual design, the dialog semantics and the
button styling respectively. These are observations of this build, not a claim that the gaps
persist through future changes — re-measure them if the track, the overlay or the filter
bar is touched:

| Gap | Measurement |
|---|---|
| Focus escapes the menu overlay | Tab 8 lands on the "All 24" filter button and Tab 9 on "AI Systems 6", both outside the overlay, while the overlay is still open |
| Control border contrast | The `--dim` ring is 1.76:1 on `--bg` (filter buttons, transparent background) and 1.63:1 on `--panel` (search input), both below the 3:1 that WCAG 1.4.11 requires. The hover and focus rings use `--acid` at 17.2:1 and pass |
| Pressed filter count contrast | The count numeral on an acid-filled filter button composites to `#647822` on `#D4FF3F` — 4.27:1, against the 4.5:1 WCAG 1.4.3 requires for 15px bold text. Lighthouse 13.5.0 against the live site, 2026-12-02 |

One measurement in the table above looks inconsistent across paths and is not. `allRvVisible`
reads false on the two GSAP paths and true on the library-blocked and reduced-motion paths: with
GSAP, `.rv` elements are revealed by `ScrollTrigger.batch` as they scroll into view, so
elements below the fold are legitimately still hidden at scroll 0. The fallback paths
force every `.rv` element visible immediately, because there is no batch reveal to run.
