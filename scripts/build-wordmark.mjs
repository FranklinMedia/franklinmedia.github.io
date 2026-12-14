/**
 * Builds the Daniel Franklin wordmark from the Franklin Media logo.
 *
 * The logo is one path with a subpath per letter, so the letters can be
 * lifted out and laid out again. DANIEL is built from the D and the E of
 * MEDIA, the I and the L of FRANKLIN and the joined A and N of FRANKLIN —
 * the same joined pair the brand artwork uses — and FRANKLIN is the brand
 * row moved down.
 *
 *   node scripts/_wordmark.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const svg = readFileSync(join(ROOT, 'public/logo.svg'), 'utf8')

/* ---------- the logo's path, split into independent subpaths ---------- */

const mainMatch = svg.match(/<path d="([^"]{1000,})"[^>]*transform="([^"]+)"/)
const d = mainMatch[1]
const transform = mainMatch[2]
const clipRect = svg.match(/<clipPath[^>]*>\s*<path d="([^"]+)"/)[1]

const commands = [...d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)].map((m) => ({
  letter: m[1],
  args: m[2].trim(),
}))

const subpaths = []
let current = []
for (const command of commands) {
  if ((command.letter === 'M' || command.letter === 'm') && current.length) {
    subpaths.push(current)
    current = []
  }
  current.push(command)
}
if (current.length) subpaths.push(current)

const parts = subpaths.map((subpath) => {
  const [first, ...rest] = subpath
  if (first.letter === 'M') {
    return { d: `${first.letter}${first.args} ${rest.map((c) => c.letter + c.args).join(' ')}` }
  }
  const numbers = first.args.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi) ?? []
  return {
    relative: true,
    dx: Number(numbers[0]),
    dy: Number(numbers[1]),
    rest: rest.map((c) => c.letter + c.args).join(' '),
  }
})

/* ---------- measure ---------- */

const browser = await chromium.launch({ executablePath: '/usr/bin/chromium' })
const page = await browser.newPage()

const measured = await page.evaluate(
  ({ parts }) => {
    const scratch = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    scratch.setAttribute('width', '4000')
    scratch.setAttribute('height', '2000')
    document.body.appendChild(scratch)

    const out = []
    let previousEnd = { x: 0, y: 0 }

    for (const part of parts) {
      const pathData = part.relative
        ? `M ${previousEnd.x + part.dx} ${previousEnd.y + part.dy} ${part.rest}`
        : part.d
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      path.setAttribute('d', pathData)
      scratch.appendChild(path)
      const box = path.getBoundingClientRect()
      const length = path.getTotalLength()
      const end = length ? path.getPointAtLength(length) : { x: 0, y: 0 }
      path.remove()
      out.push({
        d: pathData,
        x: box.x,
        y: box.y,
        width: box.width,
        height: box.height,
      })
      previousEnd = { x: end.x, y: end.y }
    }

    return out
  },
  { parts },
)

/* ---------- the letters, by their part index ---------- */

// MEDIA: M, E, D (+ its counter), I, A (+ its counter)
// FRANKLIN: F, R, the joined A and N, I, K, L, I, N
const M = 0
const E = 1
const D = [2, 3]
const F = 7
const R = 8
const AN = 9
const I_1 = 10
const K = 11
const L = 12
const I_2 = 13
const N = 14

const ROW_TOP = 278.7
const ROW_BOTTOM = 575.7
const ROW_SHIFT = ROW_BOTTOM - ROW_TOP
const LEFT = 140.4
const GAP = 30

/* ---------- the layout ---------- */

const daniel = [
  { parts: D, width: measured[D[0]].width },
  { parts: [AN], width: measured[AN].width },
  { parts: [I_1], width: measured[I_1].width },
  { parts: [E], width: measured[E].width },
  { parts: [L], width: measured[L].width },
]

const franklin = [
  { parts: [F], width: measured[F].width },
  { parts: [R], width: measured[R].width },
  { parts: [AN], width: measured[AN].width },
  { parts: [K], width: measured[K].width },
  { parts: [L], width: measured[L].width },
  { parts: [I_2], width: measured[I_2].width },
  { parts: [N], width: measured[N].width },
]

function layout(row, x) {
  let cursor = x
  return row.map((glyph) => {
    const placed = { ...glyph, x: cursor }
    cursor += glyph.width + GAP
    return placed
  })
}

const danielRow = layout(daniel, LEFT)
const franklinRow = layout(franklin, LEFT)

/* ---------- the svg ---------- */

function group(glyph, shiftY) {
  const dx = glyph.x - measured[glyph.parts[0]].x
  const dy = shiftY
  const paths = glyph.parts
    .map((index) => {
      const part = measured[index]
      const partDx = part.x - measured[glyph.parts[0]].x
      return `<path d="${part.d}" transform="translate(${partDx} 0)" style="fill:#fff;fill-opacity:1"/>`
    })
    .join('')
  return `<g transform="translate(${dx.toFixed(3)} ${dy.toFixed(3)})">${paths}</g>`
}

const danielSvg = danielRow
  .map((glyph) => group(glyph, ROW_TOP - measured[glyph.parts[0]].y))
  .join('')

const franklinSvg = franklinRow
  .map((glyph) => group(glyph, ROW_BOTTOM - measured[glyph.parts[0]].y))
  .join('')

const out = `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="1665.326" height="544.043" viewBox="0 0 1665.326 544.043">
<defs><clipPath id="a" clipPathUnits="userSpaceOnUse"><path d="${clipRect}"/></clipPath></defs>
<g clip-path="url(#a)" transform="${transform}">
${danielSvg}
${franklinSvg}
</g>
</svg>
`

writeFileSync(join(ROOT, 'public/daniel-wordmark.svg'), out)
console.log('wrote public/daniel-wordmark.svg')

/* ---------- the preview ---------- */

const preview = await browser.newPage({ viewport: { width: 1665, height: 544 } })
await preview.setContent(
  `<body style="margin:0;background:#09090A">${out.replace(
    'width="1665.326" height="544.043"',
    'width="1665" height="544"',
  )}</body>`,
)
await preview.waitForTimeout(300)
await preview.screenshot({ path: join(ROOT, '.thinkrail/context/_shots/daniel-wordmark.png') })
await preview.close()

await browser.close()
