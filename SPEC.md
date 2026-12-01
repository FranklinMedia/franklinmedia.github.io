# SPEC — developer-skills-site

Personal portfolio and capability listing for Daniel Franklin. Single-page, static, no build
step. Dark editorial aesthetic, dot-matrix hero, horizontally pinned engagement track.

This document specifies the site as built. Where a behaviour was chosen for a reason, the
reason is recorded so a later change does not reintroduce the problem.

- **Status:** shipped to `https://franklinmedia.io`
- **Source of truth:** `index.html` in this repository
- **Last verified:** 2026-12-01

---

## 1. Purpose

Present an AI engineer's capability to prospective clients and recruiters in one page, in
under a minute of reading, without requiring a build pipeline or a runtime server.

Three audiences, in priority order:

1. **Prospective client** — needs to see AI capability backed by production engineering
   credibility, and find a way to make contact fast.
2. **Recruiter / platform** — scans for concrete tools, platform depth and delivery track
   record.
3. **Peer engineer** — arrives from the GitHub link and checks the technical claims.

## 2. Scope

**In scope.** One page containing: hero, about statement, skill inventory with filtering,
selected engagements, working method, contact.

**Out of scope.** No blog, no CMS, no analytics, no contact form, no CV download, no second
page, no build tooling, no framework runtime. GitHub is the single outbound contact route.

## 3. Constraints

| # | Constraint | Reason |
|---|---|---|
| C1 | Single `index.html`, inline CSS and JS | No build step, no dependency install, editable in any text editor |
| C2 | No framework runtime | React/Vue would add a build and a hydration cost for a page with no shared state |
| C3 | Third-party JS is optional, never required | Site must be fully readable and navigable with all CDNs blocked |
| C4 | Fonts are the only render-blocking third-party asset | Prevents flash of unstyled fallback |
| C5 | Single page, hash-anchored navigation | No routing needed for six sections |
| C6 | Deployable by copying files into a GitHub Pages repo | The live domain is served from `FranklinMedia/franklinmedia.github.io` |
| C7 | Works with `prefers-reduced-motion: reduce` | Motion is decorative; nothing is communicated by it |

## 4. File manifest

All files are required for a correct deployment. They are copied together.

| File | Role | Referenced |
|---|---|---|
| `index.html` | The entire site: markup, inline CSS, inline JS | — |
| `logo.svg` | Franklin Media mark shown in the header | relative path |
| `og.png` | 1200x630 social card, dot-matrix name in site palette | **absolute** `https://franklinmedia.io/og.png` |
| `favicon.svg` | Single acid `#D4FF3F` dot on transparent background | relative path |
| `favicon-16.png` | Raster fallback | relative path |
| `favicon-32.png` | Raster fallback | relative path |
| `favicon.ico` | Multi-size fallback, also answers the implicit `/favicon.ico` request | relative path |

`og.png` is referenced by absolute URL, so until it is published alongside `index.html` the
social card is a 404 even though the page renders correctly.

## 5. Architecture

```
index.html
├── <head>          meta, Open Graph, Twitter card, fonts, inline <style>
├── <body>
│   ├── .skip        skip link
│   ├── header.nav   fixed header: logo + 4 anchors + mobile toggle
│   ├── .mnav        mobile menu overlay (dialog)
│   ├── main#content
│   │   ├── .hero        canvas dot-matrix + meta row
│   │   ├── #about       statement, prose, chip list, stats
│   │   ├── #skills      filter bar + grouped skill cards
│   │   ├── #work        pinned horizontal engagement track
│   │   ├── #process     three method steps + manifesto
│   │   └── #contact     headline, contact block, footer
│   ├── .cur        custom cursor
│   └── <script>    inline: data, filters, menu, matrix, scroll effects, cursor
└── CDN (optional)  GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.13
```

All page content lives in the inline `<script>` data arrays, not the HTML markup, so
content edits touch one place. The HTML holds only section scaffolding.

**Dependency policy.** GSAP and Lenis load from CDN and are used only for scroll-linked
motion. The code path is guarded by `if (window.gsap && window.ScrollTrigger && !REDUCE)`
with a `else` branch that restores every hidden element. No feature is exclusive to the
animated path.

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

Two families, both from Google Fonts, both preconnected.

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

### 6.4 Motion

One easing curve throughout: `--ease: cubic-bezier(.16, 1, .3, 1)`. Durations 0.25–0.8s
for state changes, 1.2–1.6s for entrance animations. Nothing loops except the scroll
drip indicator and the matrix simulation.

## 7. Page structure

### 7.1 Hero

Full viewport (`height: 100svh`, `min-height: 640px`).

- **Canvas** `#dots` — the dot-matrix rendering of `DANIEL / FRANKLIN`. `aria-hidden="true"`;
  the real heading is an `sr-only` `<h1>`.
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
- **Chip list** — 15 pill-shaped skill tags summarising the stack.
- **Stats** — four count-up figures: 100% contract success rate, 15k+ hours logged, 20+
  years engineering, 17 contracts completed.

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
and technology pills, plus a large stroked ordinal.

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
page order. A `<noscript>` list restates the six engagements as plain text.

### 7.5 Process `#process`

Three steps — Orchestrate, Observe, Ship — each with a numeral, a body paragraph naming
the specific tooling, and a tag line. Below them, a manifesto pairing a large statement
with a supporting paragraph. The stance: the model is a component, not the product.

### 7.6 Contact `#contact`

Closing headline `Let's build something solid`, with "solid" in acid. Contact block: an
availability paragraph, the GitHub address as the primary link, a circular acid
"Open GitHub" button, a footer with the name and a back-to-top link.

GitHub is the only contact channel. Any addition must not displace it.

## 8. Data model

Two arrays in the inline script drive the dynamic content.

**`GROUPS`** — five categories, 24 skills total.

| id | Label | Count |
|---|---|---|
| `ai` | AI Systems | 6 |
| `backend` | Backend | 6 |
| `frontend` | Frontend | 5 |
| `data` | Data & Messaging | 4 |
| `infra` | Infrastructure | 3 |

Each skill is `{ name, tag, blurb }`. `tag` is the category-level label shown on the card
and is matched by search.

**`P`** — the six engagement records, each `[type, title, period, description, ...tags]`.

Both are rendered through `esc()`, which escapes `& < > "`. Skill content is author-controlled
and never user-supplied, but escaping is applied uniformly rather than per-field.

## 9. Behaviour

### 9.1 Dot-matrix hero

The matrix is built once per width change and animated continuously while visible.

**Construction.** Text is rendered to an offscreen canvas in Big Shoulders Display 900 and
sampled on a grid to produce dot positions. Desktop: 8px grid, 2.2px radius. Mobile
(under 760px): 5px grid, 1.5px radius. Desktop type starts at `44%` of canvas height and
is scaled down to fit `62%` of canvas width; mobile starts at `40%` of width and fits to
`width - 40`, with the block starting at `34%` of canvas height instead of `10%`.

**Animation.** Each dot has a delay derived from its x position, so the name assembles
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

Verified behaviour:

| Viewport | Matrix ink top | Blend released at |
|---|---|---|
| 1366 × 640 | 70px | scrollY 20 |
| 1366 × 768 | 78px | scrollY 40 |
| 1440 × 900 | 94px | scrollY 40 |
| 1920 × 1080 | 118px | scrollY 60 |

**This logic must live outside the GSAP branch.** When the CDN is unreachable the matrix
still renders, so the blend still has to be released. The nav state is therefore a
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

Note that JavaScript-off visitors are already covered by the `<noscript>` block in the
work section, which lists the six engagements as plain text. The `no-pin` fallback is for
the two cases JS is running but the pinned scrub cannot: no GSAP, and reduced motion.

```css
:where(html.no-pin) .pin{height:auto;display:block;overflow-x:auto}
:where(html.no-pin) .track{flex-direction:column;padding:0 var(--pad);transform:none!important;gap:16px}
```

The narrow-viewport block carries the same declarations. `:where()` keeps both rule sets
at the same specificity, so the narrow-viewport rules — which come later in the
stylesheet — take precedence at mobile widths and the two layouts cannot silently
diverge if one is edited.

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
| Desktop, CDNs available | row, pinned | 4 by design, all reachable by scrubbing to `06` | shown |
| Desktop, no CDN | column | 0 | hidden |
| Desktop, reduced motion | column | 0 | hidden |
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

`renderSkills()` runs on filter click and on every keystroke in the search field. It
filters groups by category, then filters skills within a group by the query, then rebuilds
the group markup. The visible count, the empty state and the `NN / 24 shown` counter all
update from the same pass.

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
| Text contrast | `--bone` on `--bg` is 16.5:1; `--smoke` on `--bg` is 5.9:1; `--bone` on `--panel` is 15.3:1; `--smoke` on `--panel` is 5.4:1. All four text pairs pass AA at body size. This covers text only — the non-text contrast of control borders is a separate criterion and is not fully met; see section 16 |

## 11. Responsive rules

| Breakpoint | Change |
|---|---|
| ≤ 900px | Skill cards to 2 columns; stats to 2 columns with a 40px row gap; prose to a single column; process steps stack; manifesto and contact rows collapse to one column; search field full width |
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

- One HTML document. The only render-blocking asset is the Google Fonts stylesheet.
- The matrix samples the canvas once per resize, not per frame.
- The animation loop stops when the canvas is off-screen.
- `devicePixelRatio` is capped at 2.
- Scroll and pointer listeners are passive where the event does not need to prevent default.
- The custom cursor uses a single `requestAnimationFrame` loop shared by all listeners.

## 13. SEO and social

- Canonical URL `https://franklinmedia.io/`.
- Title: `Daniel Franklin — AI Systems & Full-Stack Engineer`.
- Description, Open Graph and Twitter card metadata with a 1200x630 image.
- `og:locale` is `en_GB`.
- `theme-color` is `#09090A`, matching the page background.

## 14. Deployment

The live domain is served by **`FranklinMedia/franklinmedia.github.io`** (branch `main`,
path `/`, `CNAME` = `franklinmedia.io`). This repository has no remote and is not the Pages
source. Publishing means copying the seven files into that repository's root.

```sh
cp index.html logo.svg og.png favicon.svg favicon-16.png favicon-32.png favicon.ico \
  <clone-of>/FranklinMedia/franklinmedia.github.io/
```

All seven files must be copied together. That repository also holds `output.css`,
`Logo2_new-min.png` and `Logo2_TM_min.svg` from an older Franklin Media splash page. The
portfolio does not reference them; they can stay unless the splash page is being replaced
wholesale.

## 15. Verification

Run against a local server:

```sh
python3 -m http.server 8099
```

Checks that must pass before any change is considered done:

1. **No-CDN render.** Block `cdnjs.cloudflare.com` and `cdn.jsdelivr.net`. All 24 skill
   cards, 6 work cards, 3 process steps and 4 stats render, the logo loads, the nav takes
   its solid backing on scroll, and there are no console errors. All 6 work cards must be
   **reachable**, not merely present in the DOM: laid out in the stacked track, with
   their descriptions visible and none sitting outside the viewport. DOM presence alone
   does not prove this — a horizontal track inside `overflow: hidden` keeps every card in
   the DOM while stranding the ones past the first three.
2. **Logo integrity.** At 1280x620, scroll to 40px. The logo is clean white, with no
   inverted dots punching through the wordmark.
3. **Blend release.** The nav's `mix-blend-mode` is `difference` at scroll 0 and `normal`
   once scrolled, on every viewport from 1366x640 to 1920x1080.
4. **Filter.** Searching `kafka` yields 1 card; clearing it restores 24.
5. **Anchor offsets.** Clicking each nav anchor lands the section heading below the header
   with the header not overlapping it.
6. **Reduced motion.** With `prefers-reduced-motion: reduce` emulated, no animation runs
   and every `.rv` element is visible. The work track must stack and all 6 cards must be
   reachable.
7. **Mobile.** At 390x844, the menu toggle opens an overlay, focus lands on the first
   link, Escape closes it, and the work cards stack vertically. Load the page cold in a
   fresh tab: the overlay's `visibility` must flip instantly on open, otherwise the links
   have no focusable children and `focus()` fails silently, leaving the keyboard on the
   toggle with no error in the console.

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
- **The "24" in `/ 24 shown` is hardcoded** in the markup while the shown count is dynamic.
  Correct today because the total is fixed at 24, but it will drift if a skill is added.
- **`esc()` does not escape apostrophes.** Safe for the current text content, which is
  never placed inside a single-quoted attribute, but a latent trap if that changes.
- **Filter button accessible names** are `"Label, N skills"` while the visible text is
  `"Label N"`. The visible label is contained in the accessible name, so this satisfies
  WCAG 2.5.3, but the two forms differ.
- **The desktop nav has no About link.** The mobile menu has five entries including
  About; the desktop header has four and omits it, since About is the first section below
  the fold. Not a defect, but the two navigations are not equivalent.

### Deployment gaps

- **The social card depends on an absolute URL** and is a 404 on any host other than
  `franklinmedia.io` unless `og.png` is served from that domain's root.
- **Google Fonts is the only external dependency that affects rendering.** A blocked
  Fonts request falls back to Arial Narrow / Impact for the display face, which changes
  the hero matrix layout because the matrix measures the fallback font's text.

## 17. Change constraints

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
- **Keep the content in the data arrays.** Markup holds scaffolding only.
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
| Logo integrity | The wordmark renders clean white with no inverted dots at scrollY 40; the nav blend is `normal`. About 160 matrix dots do overlap the logo's glyph area at that scroll position — they sit behind the solid logo rather than inverting it, which is the point of releasing the blend early |
| Blend release | `difference` at scroll 0, `normal` once scrolled, across all four desktop viewports |
| Filter | `kafka` → 1 card, counter `01`; cleared → 24 cards, counter `24`; category `infra` → 3 cards, counter `03`; no match → 0 cards with the empty state shown |
| Anchor offsets | All four desktop nav links land the section top at 80px, clearing the 66px header; hash updated |
| Reduced motion | `reduce` class applied, all 31 statement words lit, no Lenis instance, all `.rv` visible, custom cursor at `opacity: 0` |
| Mobile | Menu toggle opens the overlay, focus lands on the first menu link, Tab advances to the second, Escape closes it and returns focus to the toggle; work cards stack vertically with descriptions always visible |
| Card hover | Cursor expands to 88px reading "Read"; card description expands to 220px at full opacity |

The engagement track's reachability was checked across four paths, since the pinned
layout is the one feature that depends entirely on GSAP:

| Path | Track | Cards outside the viewport | Descriptions | Counter |
|---|---|---|---|---|
| Desktop, CDNs available | row, pinned | 4 by design; scrubbing to the end brings card 06 fully into view and the counter reads `06` | collapsed until hover | shown |
| Desktop, no CDN | column | 0 | visible | hidden |
| Desktop, reduced motion | column | 0 | visible | hidden |
| Mobile | column | 0 | visible | hidden |

Two resize cases were checked as well, since a capability-driven class could go stale if
it were set from a width check at load time:

| Case | Result |
|---|---|
| GSAP path resized 390px → 1440px | The track returns to a row, the counter returns, and the scrub engages again. No `no-pin` class is ever set on this path |
| No-CDN path resized 390px → 1440px → 500px | The class persists, the track stays stacked, and all 6 cards stay reachable |

The menu focus behaviour was verified on a **cold page load** in a fresh tab, not a warm
one, since the original defect only reproduced on a cold load. All four behaviours were
checked both with the CDNs available and with GSAP and Lenis stripped:

| Behaviour | With CDN | Without CDN |
|---|---|---|
| Open moves focus to the first menu link | pass | pass |
| Tab advances to the second menu link | pass | pass |
| Escape closes and returns focus to the toggle | pass | pass |
| Open then immediately close returns focus to the toggle | pass | pass |

Two gaps were measured on the build described here and are recorded in section 16 rather
than fixed here, since fixing them changes the visual design and the dialog semantics
respectively. These are observations of this build, not a claim that the gaps persist
through future changes — re-measure them if the track or the overlay is touched:

| Gap | Measurement |
|---|---|
| Focus escapes the menu overlay | Tab 8 lands on the "All 24" filter button and Tab 9 on "AI Systems 6", both outside the overlay, while the overlay is still open |
| Control border contrast | The `--dim` ring is 1.76:1 on `--bg` (filter buttons, transparent background) and 1.63:1 on `--panel` (search input), both below the 3:1 that WCAG 1.4.11 requires. The hover and focus rings use `--acid` at 17.2:1 and pass |

One measurement in the table above looks inconsistent across paths and is not. `allRvVisible`
reads false on the two GSAP paths and true on the no-CDN and reduced-motion paths: with
GSAP, `.rv` elements are revealed by `ScrollTrigger.batch` as they scroll into view, so
elements below the fold are legitimately still hidden at scroll 0. The fallback paths
force every `.rv` element visible immediately, because there is no batch reveal to run.
