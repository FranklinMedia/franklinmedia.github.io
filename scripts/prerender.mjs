/**
 * The prerender step. Every route is rendered to HTML at build time and the
 * result is written next to the client bundle, so the site ships static
 * pages that hydrate in the browser.
 *
 *   node scripts/prerender.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const DIST = process.env.PRERENDER_DIST ?? join(ROOT, 'dist')
const SSR = process.env.PRERENDER_SSR ?? join(ROOT, 'dist-ssr/entry-server.js')

const {
  render,
  routeTable,
  buildDocumentMeta,
  metaFor,
  fontPreloads,
  site,
} = await import(SSR)

/* ---------- the client build's asset tags ---------- */

const manifest = JSON.parse(readFileSync(join(DIST, '.vite/manifest.json'), 'utf8'))
const entry = Object.values(manifest).find((item) => item.isEntry)

if (!entry) throw new Error('The client build did not produce an entry')

const moduleScript = `<script type="module" crossorigin src="/${entry.file}"></script>`
const stylesheet = entry.css?.length
  ? `<link rel="stylesheet" crossorigin href="/${entry.css[0]}">`
  : ''

const preloaded = new Set()
const collect = (key) => {
  for (const imported of manifest[key]?.imports ?? []) {
    if (preloaded.has(imported)) continue
    preloaded.add(imported)
    collect(imported)
  }
}
collect(entry.file)
const modulePreloads = [...preloaded]
  .map((key) => `<link rel="modulepreload" crossorigin href="/${manifest[key].file}">`)
  .join('\n')

if (!moduleScript || !stylesheet) {
  throw new Error('The client build did not produce a module script and a stylesheet')
}

/* ---------- the head ---------- */

const BOOT_SCRIPT = `<script>document.documentElement.classList.remove('no-js');document.documentElement.classList.add(matchMedia('(prefers-reduced-motion: reduce)').matches?'reduce':'js')</script>`

function head({ locale, page, title, description, canonical, alternates, og }) {
  const links = alternates
    .map((alternate) => `<link rel="alternate" hreflang="${alternate.hreflang}" href="${alternate.href}">`)
    .join('\n')

  return `<!doctype html>
<html lang="${locale === 'th' ? 'th' : 'en-GB'}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="author" content="${escape(site.author)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Franklin Media">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(og.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${og.image}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="${site.imageWidth}">
<meta property="og:image:height" content="${site.imageHeight}">
<meta property="og:image:alt" content="${escape(title)}">
<meta property="og:locale" content="${og.locale}">
${og.alternateLocales.map((value) => `<meta property="og:locale:alternate" content="${value}">`).join('\n')}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(og.description)}">
<meta name="twitter:image" content="${og.image}">
<meta name="twitter:image:alt" content="${escape(title)}">
<link rel="canonical" href="${canonical}">
${links}
<link rel="alternate" hreflang="x-default" href="${alternates[0].href}">
<meta name="theme-color" content="${site.themeColor}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="/favicon-16.png" sizes="16x16" type="image/png">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="preload" as="image" href="/logo.svg">
${fontPreloads
  .map(
    (font) =>
      `<link rel="preload" href="${font.href}" as="font" type="font/woff2" crossorigin>`,
  )
  .join('\n')}
${stylesheet}
${BOOT_SCRIPT}
</head>
<body id="top" class="${locale}">
<div id="root">${page}</div>
${modulePreloads}
${moduleScript}
</body>
</html>
`
}

function escape(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/* ---------- the routes ---------- */

for (const route of routeTable) {
  const markup = await render(route.path)
  const meta = metaFor(route.page, route.locale)
  const document = buildDocumentMeta(route.page, route.locale, meta)
  const html = head({
    locale: route.locale,
    page: markup,
    title: document.title,
    description: document.description,
    canonical: document.canonical,
    alternates: document.alternates,
    og: document.og,
  })
  const file = join(DIST, route.file)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  console.log(`prerendered ${route.file}`)
}

/* ---------- the language chooser at the site root ---------- */

const detection = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Franklin Media</title>
<meta name="robots" content="noindex, follow">
<!-- Without scripting the visitor still gets the English site, one second later.
     The script below replaces this before it fires, so a browser that asked for
     Thai lands on the Thai site and not on the English one. -->
<meta http-equiv="refresh" content="1; url=/en/">
${routeTable
  .filter((route) => route.page === 'franklin-media')
  .map(
    (route) =>
      `<link rel="alternate" hreflang="${route.locale === 'th' ? 'th' : 'en-GB'}" href="${site.baseUrl}${route.path.slice(1)}">`,
  )
  .join('\n')}
<link rel="alternate" hreflang="x-default" href="${site.baseUrl}en/">
<style>
  html{background:#09090A;color:#ECEAE4;font-family:"Familjen Grotesk",system-ui,-apple-system,"Segoe UI",sans-serif;margin:0}
  body{display:grid;place-items:center;min-height:100svh;padding:24px;text-align:center}
  .m{font-family:"Big Shoulders Display","Arial Narrow",Impact,sans-serif;font-weight:900;text-transform:uppercase;font-size:clamp(38px,7vw,86px);line-height:.86;letter-spacing:-.005em;margin:0 0 28px}
  .m i{width:8px;height:8px;background:#D4FF3F;display:inline-block;margin-right:14px}
  .l{display:flex;gap:28px;justify-content:center;flex-wrap:wrap}
  a{color:#D4FF3F;text-decoration:none;border-bottom:1px solid #D4FF3F;padding-bottom:3px;font-size:19px}
  .n{color:#8B8B90;font-size:15px;margin-top:28px}
</style>
</head>
<body>
  <main>
    <h1 class="m"><i></i>Franklin Media</h1>
    <p class="l">
      <a href="/en/">English</a>
      <a href="/th/">ไทย</a>
    </p>
    <p class="n">Daniel Franklin — AI Systems &amp; Full-Stack Engineer</p>
  </main>
  <script>
  /* The language the browser asked for. This is the client-side equivalent of
     the Accept-Language header: GitHub Pages cannot read a header per request,
     so the page reads navigator.languages and sends the visitor to the
     language they asked for, and falls back to English. */
  (function(){
    var wanted = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''])
      .map(function (l) { return String(l).slice(0, 2).toLowerCase(); });
    if (wanted.indexOf('th') > -1) { location.replace('/th/'); return; }
    location.replace('/en/');
  })();
  </script>
</body>
</html>
`

writeFileSync(join(DIST, 'index.html'), detection)
console.log('wrote index.html (language chooser)')
