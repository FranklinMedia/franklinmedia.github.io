/**
 * Verification for the built site. It serves `dist/` the way GitHub Pages
 * does, opens the routes in Chromium and checks the behaviours the spec
 * requires.
 *
 *   node scripts/verify.mjs
 */
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { join, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const DIST = process.env.VERIFY_DIST ?? join(ROOT, 'dist')

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
}

function serve() {
  const server = createServer(async (request, response) => {
    const url = new URL(request.url, 'http://localhost')
    let file = join(DIST, decodeURIComponent(url.pathname))
    try {
      const info = await stat(file)
      if (info.isDirectory()) file = join(file, 'index.html')
    } catch {
      file = join(file, 'index.html')
    }
    try {
      const body = await readFile(file)
      response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
      response.end(body)
    } catch {
      response.writeHead(404).end('not found')
    }
  })
  return new Promise((resolve) => {
    server.listen(0, () => resolve({ server, port: server.address().port }))
  })
}

const results = []
function check(name, ok, detail = '') {
  results.push({ name, ok, detail })
  console.log(`${ok ? 'pass' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`)
}

const { server, port } = await serve()
const base = `http://localhost:${port}`
const browser = await chromium.launch({
  // The system Chromium, so the check does not download a browser of its own.
  executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium',
})

/* ---------- the root redirects to a language ---------- */
{
  const page = await browser.newPage()
  const errors = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.goto(`${base}/`, { waitUntil: 'domcontentloaded' })
  await page.waitForURL(/\/(en|th)\//, { timeout: 5000 }).catch(() => {})
  check('root redirects to a language', /\/en\//.test(page.url()), page.url())
  check('root redirect has no console errors', errors.length === 0, errors.join(' | '))
  await page.close()
}

/* ---------- the Daniel Franklin page ---------- */
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto(`${base}/en/daniel-franklin/`, { waitUntil: 'networkidle' })

  check('Daniel page title', (await page.title()).includes('Daniel Franklin'), await page.title())
  check('24 skill cards', (await page.locator('#skills article').count()) === 24)
  check('6 engagement cards', (await page.locator('#work article').count()) === 6)
  check('3 process steps', (await page.locator('#process .rv').count()) >= 3)
  check('the hero canvas is present', (await page.locator('canvas#dots, canvas').count()) >= 1)
  check('the statement is split into words', (await page.locator('#say [data-lit]').count()) > 20)
  check('no console errors', errors.length === 0, errors.join(' | '))

  // The matrix: the pointer pushes the dots aside and they spring back.
  const acidDots = () =>
    page.evaluate(() => {
      const canvas = document.querySelector('canvas')
      const context = canvas.getContext('2d')
      const { data } = context.getImageData(0, 0, canvas.width, canvas.height)
      let acid = 0
      for (let i = 0; i < data.length; i += 4) {
        if (data[i] > 150 && data[i + 1] > 200 && data[i + 2] < 120) acid++
      }
      return acid
    })

  await page.mouse.move(600, 300)
  await page.mouse.move(650, 320, { steps: 10 })
  await page.waitForTimeout(400)
  const pushed = await acidDots()
  check('the pointer pushes the matrix dots aside', pushed > 0, `${pushed} acid dots`)

  await page.mouse.move(1400, 880, { steps: 20 })
  await page.waitForTimeout(2500)
  const settled = await acidDots()
  check('the matrix dots spring back', settled === 0, `${settled} acid dots left`)

  // The filter.
  await page.fill('#search', 'kafka')
  await page.waitForTimeout(200)
  check('search kafka shows one card', (await page.locator('#skills article').count()) === 1)
  await page.fill('#search', '')
  await page.waitForTimeout(200)
  check('clearing the search restores 24', (await page.locator('#skills article').count()) === 24)

  await page.click('button[aria-label^="AI Systems"]')
  await page.waitForTimeout(200)
  const aiCount = await page.locator('#skills article').count()
  check('the AI category filters', aiCount === 6, `${aiCount} cards`)

  // The header carries the section links on the desktop.
  const nav = await page.evaluate(() => {
    const list = document.querySelector('header ul')
    return {
      display: list ? getComputedStyle(list).display : null,
      links: list ? Array.from(list.querySelectorAll('a')).length : 0,
    }
  })
  check('the header shows the section links', nav.display === 'flex' && nav.links === 5, JSON.stringify(nav))

  // The examples section is in the section list and renders its cards.
  check('the examples section renders', (await page.locator('#examples article').count()) === 2)

  // The words the copy marks for emphasis: acid blocks in the hero and the
  // contact headline, acid type in the manifesto.
  const emphasis = await page.evaluate(() => {
    const read = (selector) => {
      const element = document.querySelector(selector)
      if (!element) return null
      const style = getComputedStyle(element)
      return { color: style.color, background: style.backgroundColor }
    }
    return {
      lead: read('.hero-lead em'),
      contact: read('.contact-title .acid'),
      manifesto: read('.manifesto-title em'),
    }
  })
  check(
    'the emphasised words carry the acid',
    emphasis.lead?.background === 'rgb(212, 255, 63)' &&
      emphasis.contact?.background === 'rgb(212, 255, 63)' &&
      emphasis.manifesto?.color === 'rgb(212, 255, 63)',
    JSON.stringify(emphasis),
  )

  // The custom cursor: a plain dot until it is over an engagement card.
  await page.evaluate(() => {
    const element = document.querySelector('#work')
    window.scrollTo({ top: window.scrollY + element.getBoundingClientRect().top, behavior: 'instant' })
  })
  await page.waitForTimeout(900)
  const cursor = () =>
    page.evaluate(() => {
      const element = document.querySelector('div.pointer-events-none')
      return { text: element.textContent.trim(), size: getComputedStyle(element).width }
    })
  await page.mouse.move(1300, 200)
  await page.waitForTimeout(400)
  const resting = await cursor()
  check('the cursor shows no label at rest', resting.text === '', JSON.stringify(resting))

  await page.locator('#work .card').first().hover()
  await page.waitForTimeout(600)
  const overCard = await cursor()
  check(
    'the cursor reads Read over an engagement card',
    overCard.text === 'Read' && overCard.size === '88px',
    JSON.stringify(overCard),
  )

  await page.mouse.move(1300, 200)
  await page.waitForTimeout(600)
  const leftCard = await cursor()
  check('the cursor drops the label again', leftCard.text === '', JSON.stringify(leftCard))

  // The nav takes its solid backing on scroll.
  await page.evaluate(() => window.scrollTo(0, 600))
  await page.waitForTimeout(300)
  const blend = await page.evaluate(
    () => getComputedStyle(document.querySelector('header')).mixBlendMode,
  )
  check('the nav drops the difference blend on scroll', blend === 'normal', blend)

  await page.close()
}

/* ---------- the Franklin Media page ---------- */
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto(`${base}/en/`, { waitUntil: 'networkidle' })
  check('Franklin Media title', (await page.title()).includes('Franklin Media'), await page.title())
  check('the services grid renders', (await page.locator('#services article').count()) === 4)
  check('the page carries the wordmark', (await page.locator('canvas').count()) === 1)
  check('the approach steps render', (await page.locator('#approach .step').count()) === 3)
  check('no console errors on the media page', errors.length === 0, errors.join(' | '))

  await page.close()
}

/* ---------- Thai ---------- */
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await page.goto(`${base}/th/daniel-franklin/`, { waitUntil: 'networkidle' })
  check('the Thai page declares th', (await page.getAttribute('html', 'lang')) === 'th')
  check('the body carries the language class', await page.evaluate(() => document.body.classList.contains('th')))
  check('the Thai page is translated', (await page.locator('#skills article').count()) === 24)
  await page.close()
}

/* ---------- the mobile menu ---------- */
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await page.goto(`${base}/en/daniel-franklin/`, { waitUntil: 'networkidle' })
  const mobileNav = await page.evaluate(() => {
    const list = document.querySelector('header ul')
    const toggle = document.querySelector('header button')
    return {
      list: list ? getComputedStyle(list).display : null,
      toggle: toggle ? getComputedStyle(toggle).display : null,
    }
  })
  check(
    'the mobile header shows the toggle, not the links',
    mobileNav.list === 'none' && mobileNav.toggle === 'flex',
    JSON.stringify(mobileNav),
  )

  await page.click('button[aria-controls="mnav"]')
  await page.waitForTimeout(400)
  const expanded = await page.getAttribute('button[aria-controls="mnav"]', 'aria-expanded')
  check('the menu toggle opens the overlay', expanded === 'true')
  const focused = await page.evaluate(() => document.activeElement?.textContent?.trim() ?? '')
  check('focus lands inside the menu', focused.length > 0, focused)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(400)
  const closed = await page.getAttribute('button[aria-controls="mnav"]', 'aria-expanded')
  check('Escape closes the menu', closed === 'false')
  await page.close()
}

/* ---------- reduced motion ---------- */
{
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  })
  await page.goto(`${base}/en/daniel-franklin/`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(400)
  const hidden = await page.evaluate(
    () =>
      Array.from(document.querySelectorAll('.rv')).filter(
        (element) => getComputedStyle(element).opacity === '0',
      ).length,
  )
  check('reduced motion shows every reveal', hidden === 0, `${hidden} hidden`)
  const trackDirection = await page.evaluate(
    () => getComputedStyle(document.querySelector('#work .track')).flexDirection,
  )
  check('reduced motion stacks the track', trackDirection === 'column', trackDirection)
  await page.close()
}

await browser.close()
server.close()

const failed = results.filter((result) => !result.ok)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
if (failed.length) process.exit(1)
