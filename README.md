# developer-skills-site

Personal portfolio site for Daniel Franklin, built with Hugo. Dark reference aesthetic,
dot-matrix hero wordmark, GSAP + Lenis scroll work, degrades to a full static render without
them. Every dependency ships with the site: no CDN, no font service, no third-party
origin is contacted at runtime.

- `hugo.toml` — site configuration: base URL, params, markup settings
- `content/` — all the copy: `sections/` (one file per page section), `skills/` (one file
  per skill, 24), `engagements/` (one file per engagement, 6)
- `layouts/` — the page and one partial per section
- `assets/css/style.css`, `assets/js/app.js` — the stylesheet and the script
- `assets/vendor/js/` — vendored GSAP 3.12.5, ScrollTrigger and Lenis 1.1.13
- `assets/vendor/fonts/` — self-hosted Big Shoulders Display and Familjen Grotesk (woff2)
- `static/` — logo, social card and favicons, copied to the site root as-is
- `.github/workflows/pages.yml` — builds the site and deploys it to GitHub Pages
- `SPEC.md` — the site specification: design system, behaviour, accessibility, deployment,
  verification record and known limitations

`SPEC.md` is not deployed. It documents the site as built and records three measured
accessibility gaps that were deliberately deferred rather than missed: the filter button
and search input borders fall below WCAG 1.4.11's 3:1 non-text minimum, the count numeral
on the pressed filter button falls below WCAG 1.4.3's 4.5:1 text minimum, and the menu
overlay declares `aria-modal="true"` without a focus trap. All three are written up with
their measurements in `SPEC.md` section 16.

## Local preview

```sh
hugo server
```

To preview the built output exactly as it is deployed:

```sh
hugo
python3 -m http.server 8099 --directory public
```

Hugo `0.170.1` is the version the site is verified against.

## Deployment

The live domain `franklinmedia.io` is served by **FranklinMedia/franklinmedia.github.io**
(`CNAME` = `franklinmedia.io`), which is this repository. The Hugo source lives here, and
GitHub Actions builds it and publishes `public/` to GitHub Pages on every push to `main`.

One-time repository setting: **Settings → Pages → Build and deployment → Source must be
"GitHub Actions"**, not "Deploy from a branch". The built site is not committed to the
repository, so the legacy branch source would serve the source tree.

```sh
git push origin main
```

The workflow pins Hugo `0.170.1` and does not override `baseURL`, so canonical and Open
Graph URLs stay on `franklinmedia.io` rather than the `*.pages.dev` preview domain.
