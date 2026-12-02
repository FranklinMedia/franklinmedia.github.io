# Hugo vs Astro for `developer-skills-site`

**Outcome: Hugo was adopted.** The site is now built by Hugo 0.170.1, with the copy in
`content/`, the templates in `layouts/` and the assets in `assets/`. The two card grids
are rendered at build time, so the site no longer depends on JavaScript to show its
skills or its engagements. The findings below still hold; the migration notes at the end
record what the adoption changed.

**Research only. No files in `developer-skills-site/` were modified.**

Method: both generators were installed, and the real site was ported into each — the
actual CSS, the actual 19 KB of JS, the actual 24 skills and 6 engagements. All three
builds (current `index.html`, Hugo output, Astro output) were served locally and driven
in Chromium over the paths SPEC §15 defines. Numbers below are measured, not estimated.

Environment: Linux x64, Node v26.13.1, Go present, **npm absent** (pnpm 12.24.0 was used
to fetch Astro; this is a property of this machine, not of Astro). Hugo v0.170.1,
Astro 7.4. Chromium only — no Firefox or WebKit binary is installed, so no
cross-engine confirmation was possible.

---

## Recommendation

**Adopt Hugo if you want the no-JS improvement. Otherwise keep `index.html` as it is.**

Astro's only advantage over Hugo here is a per-page component model, and this site has
one page with one inline GSAP script. Islands architecture has nothing to isolate.
Astro costs 0.9–1.8 s per build, 157 MB of `node_modules`, and a workaround on every
third-party script tag.

But the strongest option is neither generator. **The only measurable benefit of a
generator here is server-rendering the two card grids, and that can be done by hand**,
with no toolchain at all. See *Recommendation paths* below.

---

## The problem being solved

With JavaScript disabled, the current site renders:

| | Skill cards | Engagement cards | Filter buttons |
|---|---|---|---|
| Current `index.html` | **0** | **0** | **0** |
| Hugo | 24 | 6 | 6 |
| Astro | 24 | 6 | 6 |

The site does **not** go blank without JS. Hero, about statement, section headings, the
three process steps and the contact block are static markup and always render.

The `<noscript>` block at `index.html:377` is **not stale**. It lists all six engagements
in condensed form — "Full stack SQL Server → .NET → React", "AI app development and
model integration", "Azure expert — Service Bus, cache, SignalR", "Azure Active
Directory Premium", "Zero-disruption migration", "Backend and frontend lead" — and each
line corresponds to one of the six current `P` entries. The skill names also survive
without JS, in the static ticker at `index.html:334`.

So the gap is precisely:

- the **24 skill blurbs and their category tags** (names survive in the ticker)
- the **6 engagement descriptions, periods and technology tags** (titles survive in
  `<noscript>`)
- the **filter and search UI**

**This gap only exists when JS is disabled.** With the CDNs blocked the site renders
fully, because the JS is inline and the data ships inside it.

---

## Measured comparison

| | Current site | Hugo 0.170.1 | Astro 7.4 |
|---|---|---|---|
| Cold build | none | **39–50 ms** | 866–1695 ms |
| Warm build | none | 39–51 ms | 917–1804 ms |
| Toolchain | none | 59 MB binary | 157 MB `node_modules` |
| Project source | 1 file | 192 KB | 384 KB |
| Deploy output | 7 files / 110 KB | 9 files / 115 KB | 7 files / 114 KB |
| `index.html` | 48,034 B | 52,174 B | 51,441 B |
| Inline JS | 18,906 B | 13,568 B | 13,568 B |
| Local HTTP requests | 5 | 5 | 5 |

The 5,338-byte inline JS saving is **not a generator benefit**. It is the cost of
build-time rendering: once the cards are in the HTML, the `GROUPS` and `P` data arrays
leave the script. The same saving is available with no generator at all, by writing the
cards into `index.html` directly. Both ports land on 13,568 B because both ship the
same rewritten script.

Hugo's output is 9 files, not 7: it adds `index.xml` and `sitemap.xml`. Neither is in
the README's copy list, so a migration changes the deploy step from *copy these 7 named
files* to *copy the output directory*, and the README needs updating either way.

Astro's build time range is wide because it depends on whether `node_modules` and the
`.astro` cache are warm. The fastest observed was 866 ms with a warm cache and warm
`node_modules`; the slowest was 1804 ms on a fully cold tree. Hugo's range is tight
because it has no cache to warm — 39–51 ms regardless.

---

## C1 is preserved by both

The non-obvious result: **a generator does not force external asset files.** Both emit a
single self-contained `index.html` with inline CSS and JS.

- **Hugo** — `{{ readFile "content-js/app.js" | safeJS }}` and
  `{{ readFile "content-js/site.css" | safeCSS }}`
- **Astro** — `<script is:inline set:html={app}></script>` and
  `<style is:inline set:html={css}></style>`

Final script structure in both builds is identical to the original: one boot script in
`<head>`, three CDN `<script src>` tags in `<body>`, one inlined app script last. In
Astro the boot script must be `is:inline` to stay a classic script — see the Astro
cons below.

---

## Verification

**15 combinations** — 5 paths × 3 builds — all with 0 console errors and the browser
cache disabled. Every row below was measured against the **final** artifacts: one boot
script per build, the `html.no-js` rules present, cards server-rendered, and Astro's
unreferenced `public/app.js` and `public/boot.js` removed.

| Path | `htmlClass` | Track | Cards outside viewport | Counter | ScrollTriggers | Errors |
|---|---|---|---|---|---|---|
| CDN | `js lenis` | row | 4 (by design) | shown | 30 | 0 |
| No-CDN | `js no-pin` | column | 0 | hidden | — | 0 |
| Reduced motion | `reduce no-pin` | column | 0 | hidden | 0 | 0 |
| Mobile 390×844 | `js lenis` | column | 0 | hidden | 29 | 0 |
| JS disabled | `no-js` | column | 0 | hidden | — | 0 |

On the four JS-on paths, every measured value is **identical** between the current site,
the Hugo build and the Astro build — compared field by field, not by eye: card counts,
group counts, filter buttons, process steps, stats, track direction, description
max-height and opacity, cards outside the viewport, `htmlClass`, ScrollTrigger
registrations, and the `sk-n` / `pt-n` counters.

Mobile registers 29 ScrollTriggers against 30 on desktop: the pinned horizontal track
is not created below 761 px, because the track stacks instead.

Behaviours exercised and confirmed identical on all three:

- Filter click → 6 visible cards, `sk-n` = `06`, `aria-pressed` moves to the clicked
  button only
- Search `kafka` → 1 card, `sk-n` = `01` (SPEC §15 item 4)
- Search cleared → 24 cards restored
- Nonsense query → 0 cards, empty state visible
- Mobile menu opens, focus lands on the first link inside `.mn-l`, Escape returns focus
  to the toggle
- Rendered text of all 24 skills and all 6 engagements is byte-identical, including
  `&` and embedded quotes in the engagement descriptions

The only differences between builds are on the JS-disabled path, and they are the
intended improvement.

---

## Hugo — pros and cons

### Pros

- **39–50 ms builds.** Roughly 20–45× faster than Astro, and it does not matter for one page.
- **One 59 MB binary.** No Node, no `node_modules`, no lockfile, no dependency audit.
  The entire toolchain is one file you can delete.
- **No script rewriting.** Hugo emitted the three CDN `<script src>` tags verbatim, in
  document order, as classic scripts. Zero workaround needed.
- **Single self-contained output** via `readFile | safeJS`, matching C1 exactly.
- **Go templates are close enough to HTML** that the port was mechanical.
- **Bonus `sitemap.xml` and `index.xml`** for free.

### Cons

- **Go templates are verbose and easy to get wrong.** Two real errors during the port:
  `after` takes `(INDEX, SEQUENCE)` not `(SEQUENCE, INDEX)`, and Go has no slice-literal
  syntax, so `{{ range $w[4:] }}` does not parse. The working form is
  `{{ range $i2, $tag := $w }}{{ if ge $i2 4 }}…{{ end }}{{ end }}`.
- **`.Site.Data` is deprecated** since Hugo 0.156 (your own build warns). Use `hugo.Data`.
- **Hugo's asset cache bit me.** `resources/_gen` served a stale `app.js` after I edited
  the source, and the build reported success. `rm -rf resources/` fixed it. Worth knowing
  before you trust a green build.
- **Go templates cannot express the data-array shape cleanly.** `P` is an array of
  arrays; indexing into it from a template is awkward.
- **No component model.** Fine for one page, limiting if the site ever grows sections.

---

## Astro — pros and cons

### Pros

- **Component model and islands.** Real value on a multi-section site with interactive
  widgets. Zero value here: one page, one inline GSAP script, nothing to isolate.
- **Content collections** with typed schemas. Genuinely nice if the site grows a blog
  or case-study pages.
- **Local npm imports work.** `import gsap from 'gsap'` uses GSAP's own ESM build and
  runs fine. This is the clean route if you go this way.
- **Also emits a single self-contained `index.html`** via `is:inline set:html`.
- **Faster iteration than Hugo** once the dev server is running, if you like component
  boundaries.

### Cons

- **Astro's default script processing rewrites third-party CDN `<script src>` tags into
  ES module imports**, which breaks UMD global builds. GSAP 3.12.5's CDN bundle then
  throws `TypeError: Cannot set property window of #<Window> which has only a getter`
  and `window.gsap` is never defined. The fix is `is:inline` on every CDN tag — which
  I applied. This is **not** "Astro breaks GSAP": it is Astro converting CDN script tags
  to modules, and UMD builds not surviving that. Installing GSAP as a dependency and
  importing it works.
- **The mechanism is engine-independent**, contrary to what I first reported. GSAP's UMD
  wrapper does `e((t=t||self).window=t.window||{})`, assigning to `window.window`, which
  is a getter-only accessor in all three engines:
  - Chromium: `readonly attribute Window window;`
  - Firefox: `readonly attribute WindowProxy window;`
  - WebKit: `[DoNotCheckSecurity, LegacyUnforgeable, CustomGetter] readonly attribute WindowProxy window;`

  In a classic script the assignment is sloppy-mode and a silent no-op. In a module it is
  strict-mode, and strict-mode assignment to a getter-only accessor throws. Module code
  is always strict per ECMAScript; I confirmed both halves in Node.
- **Astro defers inline scripts.** Astro's default processing turns a plain `<script>` in
  a component into `<script type="module">`, which is deferred: it executes after
  parsing, not inline. I confirmed this with an isolated build — a plain inline class
  swap in a `.astro` file was emitted as `type="module"`. This matters because the
  `.js .rv{opacity:0;transform:translateY(40px)}` rule at `index.html:153` gates the
  reveal animation on the `js` class, which the boot script sets. **Mark the class swap
  `is:inline`** so it stays a classic script in `<head>`. In the final build the class
  lands at 156 ms against `DOMContentLoaded` at 195 ms, before parsing completes, so
  there is no flash — but that depends on the swap being `is:inline`, and a deferred
  swap could paint the `.rv` content visible first, then hide it, then reveal it.
- **157 MB of `node_modules`** for a site with no dependencies.
- **0.9–1.8 s builds.** Irrelevant for one page, but it is 20–45× Hugo.
- **npm is not installed on this machine.** `pnpm` was available and worked. On a normal
  dev box npm ships with Node, so this is a local-machine issue, not an Astro issue.
- **An extra conceptual layer.** `.astro` files, frontmatter, client directives, and the
  `is:inline` escape hatch you must remember to use.

---

## Migration cost, measured

Server-rendering the cards means the filter and search can no longer assign
`innerHTML`. Three concrete changes:

1. **`renderSkills()` must query the DOM.** Instead of building HTML from the data
   arrays, it toggles `hidden` on the pre-rendered `.sk-group` and `.sk-card` nodes and
   recomputes `sk-n`.

2. **`renderFilters()` must not replace `filtersEl.innerHTML`.** The original rebuilds
   the buttons on every render, which would destroy the server-computed counts. It must
   only update `aria-pressed` on the existing `.fbtn` elements.

3. **The CSS needs a `[hidden]` rule.** `.sk-card` sets `display:flex`, which beats the
   UA `[hidden]` rule, so filtered-out cards would stay visible. Scope it:
   `.sk-card[hidden]{display:none!important}`. A blanket `[hidden]{display:none!important}`
   is wrong — it outranks the mobile menu's `.mnav{display:flex!important}` and I broke
   the closed overlay with it.

4. **The GSAP scrub counter must read the DOM.** Line 258 reads `P.length`; with
   pre-rendered cards that becomes
   `document.querySelectorAll('#track .card').length`, or the `01 / 06` counter reads
   `undefined`.

5. **A `html.no-js` CSS fallback is required.** This one is not obvious and I only found
   it by measuring. The `no-pin` class is set by JavaScript, so with JS off the
   engagement track stays horizontal inside `.pin{overflow:hidden}` and **4 of the 6
   cards are clipped and unreachable**. The fix is four CSS rules keyed on `html.no-js`
   — the class already exists in your HTML and the boot script removes it, so it
   matches only when scripting is off. I verified this stacks the track and brings all
   six cards into view.

6. **The `<noscript>` block must be deleted in any migration.** Both ports carry it
   through to the built output. With JS off, a generator build would render the six
   server-rendered engagement cards *and* the six-item `<noscript>` list — the same six
   engagements twice, in two different formats. The `<noscript>` list is only there to
   compensate for cards that do not exist without JS. Once the cards are in the HTML it
   is redundant and must go.

7. **The boot script must stay a classic script in `<head>`.** In Astro, a plain
   `<script>` in a component becomes `type="module"`, which is deferred. The class
   swap has to run before first paint or the `.js .rv{opacity:0}` reveal gate paints
   the content visible, then hides it, then reveals it. Mark it `is:inline`. In Hugo
   the equivalent is `{{ readFile "content-js/boot.js" | safeJS }}`, which stays
   classic. Note also that the boot script must be semicolon-terminated: without it,
   it merges with the following IIFE and throws
   `classList.add(...) is not a function` — which is exactly the failure that made
   both ports look dead while still rendering every card.

Items 1–4 are the same work in both generators. Items 5 and 6 are pure additions that
apply to every option, including doing it by hand. Item 7 is generator-specific.

**The generator alone is not sufficient.** Items 5 and 6 are both required on top of
it. A build that server-renders the cards but ships the original CSS and the original
`<noscript>` block is *worse* than not migrating: the engagement list appears twice,
and 4 of the 6 engagement cards stay clipped by `.pin{overflow:hidden}` with JS off.

---

## SPEC implications

Adopting a generator is an amendment, not a swap. These sections would need updating:

- **§3 C1** — "Single `index.html`, inline CSS and JS; no build step" becomes "single
  `index.html` produced by a build"
- **§3 C2** — "No framework runtime" gains a build-time toolchain
- **§8** — the two-array data model moves out of the inline script into data files
- **§17** — "Keep the content in the data arrays. Markup holds scaffolding only" is
  directly contradicted
- **§18** — the verification record must be re-measured against generator output
- **§9.4a** — the `no-pin` fallback discussion needs the new `html.no-js` case
- **§7.4** — the engagement section's `<noscript>` list must be removed
- **§16** — the no-JS gap changes from "skill blurbs and engagement details missing"
  to "nothing missing"

Doing it by hand without a generator still breaks §8 and §17, but leaves §3 intact.

---

## Recommendation paths

**Option 1 — keep `index.html` as it is.** Nothing amended, nothing added, the no-JS gap
stays. Correct choice if the no-JS case is not worth the constraint changes.

**Option 2 — hand-render the cards into `index.html`.** Write the 24 skills and 6
engagements as static markup, keep the JS for filtering only, add the
`.sk-card[hidden]` rule and the `html.no-js` rules, and delete the `<noscript>` block.
You get the entire measured benefit of a generator — 24 skill cards and 6 engagement
cards visible with JS off — with no toolchain, no build step, and no dependency. Cost:
one large file to edit by hand, and §7.4, §8 and §17 need amending. **This is the best
value if the no-JS case matters.**

**Option 3 — adopt Hugo.** Same benefit, plus content becomes data files you can edit
without touching markup, and a 40 ms rebuild. Cost: a build step, a Go template layer,
amendments to §3, §7.4, §8, §17 and §18, and a deploy step that changes from copying 7
named files to copying a directory (Hugo also emits `index.xml` and `sitemap.xml`).

**Option 4 — adopt Astro.** Justified only if the site grows multiple pages with
interactive components. Cost: `is:inline` on every third-party script tag *and* on the
boot script, 157 MB of dependencies, and 0.9–1.8 s builds.

---

## Findings that apply to every option

1. **A `html.no-js` CSS fallback is missing.** With JS off, 4 of 6 engagement cards are
   clipped by `.pin{overflow:hidden}`. This is a latent bug in the current site,
   independent of any generator, and it becomes visible the moment the cards are
   server-rendered. Four CSS rules fix it.
2. **The `<noscript>` engagement list must be removed on migration.** It is currently
   correct — all six condensed titles match the six `P` records — and it exists only to
   stand in for cards that do not exist without JS. Once the cards are server-rendered
   it would duplicate them.
3. **The GSAP scrub counter depends on `P.length`** (line 258). Any change to how the
   engagement cards are produced must update this.
4. **The `no-pin` class is set by JavaScript**, which is why the track does not stack
   when JS is off.
5. **A counts-only parity check reports a dead page as a pass.** A thrown error inside
   the IIFE leaves the page visually complete but inert. The behavioural test is
   `htmlClass` reading `"js lenis"`, `ScrollTrigger.getAll().length` being 30, and the
   filter actually changing the visible card set.

---

## Artifacts

Everything above was built in `/tmp/ssg-spike` (throwaway) and has been cleaned up.
`developer-skills-site/` is untouched — `git status` shows only your untracked `.idea/`.

---

## What the adoption changed

All seven migration items in this report were applied, and the "Recommendation paths"
section's Option 3 was taken.

| Item from this report | Outcome |
|---|---|
| 1. `renderSkills()` must query the DOM | Done — it toggles `hidden` on the server-rendered `.sk-group` and `.sk-card` nodes |
| 2. `renderFilters()` must not replace the buttons | Done — it only moves `aria-pressed`; the counts are rendered by Hugo |
| 3. The CSS needs a `[hidden]` rule | Done — `.sk-card[hidden],.sk-group[hidden]{display:none!important}`, scoped, not blanket |
| 4. The GSAP scrub counter must read the DOM | Done — it counts `#track .card` |
| 5. An `html.no-js` CSS fallback is required | Done — four rules, mirroring the `no-pin` block |
| 6. The `<noscript>` block must be deleted | Done |
| 7. The boot script must stay a classic script in `<head>` | Done — it is inlined in `layouts/partials/head.html` |

Two things this report did not anticipate:

- **Hugo has no paragraph render hook.** Markdown paragraphs cannot be given a class, so
  prose that needs the `.rv` reveal class (the hero paragraphs, the manifesto paragraph,
  the contact paragraph) lives in front matter and is rendered by the template. Prose
  whose wrapper carries the class, such as the two about paragraphs, stays in the body.
- **The output is no longer a single self-contained file.** CSS and JS are separate
  fingerprinted assets with subresource integrity, which means the deploy step changes
  from copying named files to deploying a directory.

Verified against the pre-migration site on five paths (CDN available, CDN blocked, reduced
motion, mobile, scripting disabled) plus the filter and search states: every observable
value matches except the intended differences. See `SPEC.md` section 18.
