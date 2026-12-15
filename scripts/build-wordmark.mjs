/**
 * Builds the Daniel Franklin wordmark from the Franklin Media logo.
 *
 * The logo is one path with a subpath per letter, so the letters can be
 * lifted out and laid out again. A letter that has a counter, such as the D
 * of MEDIA, is more than one subpath, and its contours have to stay in the
 * same path element: split across two of them the counter fills in and the
 * letter becomes a blob.
 *
 * DANIEL is the D and the E of MEDIA, the I and the L of FRANKLIN and the
 * joined A and N of FRANKLIN, the same joined pair the brand artwork uses.
 * FRANKLIN is the brand row, moved down and untouched, because its spacing
 * around the ligature is part of the design.
 *
 *   node scripts/build-wordmark.mjs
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

/* ---------- the letters, grouped into glyphs ---------- */

const ROW_TOP = 278.7
const ROW_BOTTOM = 575.7
const ROW_SHIFT = ROW_BOTTOM - ROW_TOP

function groupRow(y) {
  const row = measured.filter((part) => Math.abs(part.y - y) < 60).sort((a, b) => a.x - b.x)
  const glyphs = []
  for (const part of row) {
    const last = glyphs[glyphs.length - 1]
    if (last && part.x < last.x + last.width - 2) {
      last.parts.push(part)
      last.width = Math.max(last.width, part.x + part.width - last.x)
    } else {
      glyphs.push({ x: part.x, y: part.y, width: part.width, parts: [part] })
    }
  }
  return glyphs
}

const franklinRow = groupRow(ROW_TOP)
const mediaRow = groupRow(ROW_BOTTOM)

// FRANKLIN: F, R, the joined A and N, I, K, L, I, N
// MEDIA: M, E, D (with its counter), I, A (with its counter)
const F = franklinRow[0]
const R = franklinRow[1]
const AN = franklinRow[2]
const I_1 = franklinRow[3]
const K = franklinRow[4]
const L = franklinRow[5]
const I_2 = franklinRow[6]
const N = franklinRow[7]

const M = mediaRow[0]
const E = mediaRow[1]
const D = mediaRow[2]
const I_MEDIA = mediaRow[3]
const A = mediaRow[4]

/* ---------- the spacing ---------- */

// The gaps the brand artwork uses between its letters.
const gap = (left, right) => right.x - (left.x + left.width)

const BEFORE_A = gap(I_MEDIA, A)
const AFTER_N = gap(AN, I_1)
const AFTER_I = gap(I_MEDIA, A)
const AFTER_E = gap(E, D)

// The gap between two diagonals. The brand has no pair of them to copy, so it
// is the even gap the artwork uses between its other letters.
const BETWEEN_DIAGONALS = gap(F, R)

/* ---------- the layout ---------- */

const LEFT = franklinRow[0].x

// DANIEL is spelled with the ordinary letters: the A of MEDIA, with its
// crossbar and its counter, and the N of FRANKLIN. The joined A and N stay in
// the brand row below.
const daniel = []
let cursor = LEFT
for (const [glyph, space] of [
  [D, 0],
  [A, BEFORE_A],
  [N, BETWEEN_DIAGONALS],
  [I_1, AFTER_N],
  [E, AFTER_I],
  [L, AFTER_E],
]) {
  daniel.push({ ...glyph, x: cursor })
  cursor += glyph.width + space
}

/* ---------- the svg ---------- */

// A glyph is one path element: its contours have to stay together for the
// counters to cut their holes. The parts keep their own coordinates, and the
// group carries the glyph to its place.
function pathFor(glyph, shiftX, shiftY) {
  const d = glyph.parts.map((part) => part.d).join(' ')
  return `<path d="${d}" transform="translate(${shiftX.toFixed(3)} ${shiftY.toFixed(3)})" style="fill:#fff;fill-opacity:1"/>`
}

const danielSvg = daniel
  .map((glyph) => pathFor(glyph, glyph.x - glyph.parts[0].x, ROW_TOP - glyph.parts[0].y))
  .join('\n')

// The brand row, moved down and otherwise untouched.
const franklinSvg = franklinRow
  .map((glyph) => pathFor(glyph, 0, ROW_SHIFT))
  .join('\n')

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
console.log(
  'gaps: before the A',
  BEFORE_A.toFixed(1),
  '| between the diagonals',
  BETWEEN_DIAGONALS.toFixed(1),
  '| after the N',
  AFTER_N.toFixed(1),
  '| after the I',
  AFTER_I.toFixed(1),
  '| after the E',
  AFTER_E.toFixed(1),
)

/* ---------- the preview ---------- */

const preview = await browser.newPage({ viewport: { width: 1666, height: 545 } })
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
