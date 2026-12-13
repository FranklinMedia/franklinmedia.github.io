# Vendored dependencies

Third-party code and fonts ship with the repository. The site contacts no third-party
origin at runtime.

## JavaScript (`assets/vendor/js/`)

| File | Library | Version | Source |
|---|---|---|---|
| `gsap.min.js` | GSAP core | 3.12.5 | `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js` |
| `ScrollTrigger.min.js` | GSAP ScrollTrigger plugin | 3.12.5 | `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js` |
| `lenis.min.js` | Lenis | 1.1.13 | `https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js` |
| `video.min.js` | Video.js | 8.23.4 | `https://cdn.jsdelivr.net/npm/video.js@8.23.4/dist/video.min.js` |

The first three are the UMD builds and register the globals `gsap`, `ScrollTrigger` and
`Lenis`. GSAP and ScrollTrigger are covered by the
[GSAP Standard License](https://gsap.com/standard-license); Lenis is MIT licensed.
Video.js is the UMD build and registers the global `videojs`; it is Apache 2.0 licensed.
It is fetched only on pages that hold a video player: the player partial flags the page
and `layouts/partials/scripts.html` includes the script only then.

## Stylesheets (`assets/vendor/css/`)

| File | Library | Version | Source |
|---|---|---|---|
| `video-js.css` | Video.js control bar styles | 8.23.4 | `https://cdn.jsdelivr.net/npm/video.js@8.23.4/dist/video-js.css` |

The Video.js stylesheet carries its icon font inline as a base64 data URI, so the control
bar needs no font request and no separate font file. It is loaded without blocking render
and the site stylesheet overrides its colours and corners.

Update a library by replacing the file, then bumping the version in `SPEC.md`.

## Fonts (`assets/vendor/fonts/`)

| File | Family | Weights | Subset |
|---|---|---|---|
| `big-shoulders-display-latin.woff2` | Big Shoulders Display | 400–900 (variable) | latin |
| `big-shoulders-display-latin-ext.woff2` | Big Shoulders Display | 400–900 (variable) | latin-ext |
| `familjen-grotesk-latin.woff2` | Familjen Grotesk | 400–600 (variable) | latin |
| `familjen-grotesk-latin-ext.woff2` | Familjen Grotesk | 400–600 (variable) | latin-ext |

Both families are licensed under the
[SIL Open Font License 1.1](https://openfontlicense.org/).

`layouts/partials/fonts.html` turns these into `@font-face` rules. The rules are emitted
into a generated CSS file rather than inlined in the HTML because Hugo's HTML minifier
rewrites `unicode-range` values (it turns `U+0000-00FF` into `U+??`); the CSS minifier
leaves them alone.
