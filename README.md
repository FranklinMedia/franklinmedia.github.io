# developer-skills-site

Single-file portfolio site for Daniel Franklin. Dark reference aesthetic, dot-matrix hero
name, GSAP + Lenis scroll work, degrades to a full static render without them.

- `index.html` — the entire site, no build step
- `SPEC.md` — the site specification: design system, behaviour, accessibility, deployment,
  verification record and known limitations
- `logo.svg` — Franklin Media mark, used in the header
- `og.png` — 1200x630 social card, dot-matrix name in the site palette
- `favicon.svg` — a single acid `#D4FF3F` dot on a transparent background, matching the
  custom cursor; plus `favicon-16.png`, `favicon-32.png` and a multi-size `favicon.ico`
  as raster fallbacks

`SPEC.md` is not deployed. It documents the site as built and records two measured
accessibility gaps that were deliberately deferred rather than missed: the filter button
and search input borders fall below WCAG 1.4.11's 3:1 non-text minimum, and the menu
overlay declares `aria-modal="true"` without a focus trap. Both are written up with their
measurements in `SPEC.md` section 16.

## Local preview

```sh
python3 -m http.server 8099
```

## Deployment

The live domain `franklinmedia.io` is served by **FranklinMedia/franklinmedia.github.io**
(branch `main`, path `/`, `CNAME` = `franklinmedia.io`). This repo has no remote and is not
the Pages source — publishing means copying files into that repo's root.

```sh
cp index.html logo.svg og.png favicon.svg favicon-16.png favicon-32.png favicon.ico \
  <clone-of>/FranklinMedia/franklinmedia.github.io/
```

All seven files must be copied together. `og.png` is referenced by absolute URL as
`https://franklinmedia.io/og.png` in `og:image` and `twitter:image`, so until it is pushed
alongside `index.html` the social card is a 404. `logo.svg` and the favicons are referenced
by relative path and fall back to the browser default if missing. `favicon.ico` also
answers the implicit `/favicon.ico` request that browsers and link-preview scrapers make,
which currently 404s on the live domain.

That repo also holds `output.css`, `Logo2_new-min.png` and `Logo2_TM_min.svg` from an older
Franklin Media splash page. The portfolio does not reference them, but they can be left in
place unless the splash page is being replaced wholesale.
