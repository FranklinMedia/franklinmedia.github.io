import { createServer } from 'node:http'
import { readFileSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const DIST = join(ROOT, 'dist')
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp4': 'video/mp4' }

const server = createServer((request, response) => {
  const url = new URL(request.url, 'http://localhost')
  let file = join(DIST, decodeURIComponent(url.pathname))
  try {
    if (statSync(file).isDirectory()) file = join(file, 'index.html')
  } catch {
    file = join(file, 'index.html')
  }
  try {
    const body = readFileSync(file)
    response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
    response.end(body)
  } catch {
    response.writeHead(404).end('not found')
  }
})
await new Promise((resolve) => server.listen(0, resolve))
const port = server.address().port
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium' })

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
page.on('pageerror', (e) => console.log('PAGEERROR', e.message.slice(0, 200)))
await page.goto(`http://localhost:${port}/en/`, { waitUntil: 'networkidle' })
console.log('sections:', await page.evaluate(() => Array.from(document.querySelectorAll('section')).map((s) => s.id)))
console.log('approach html:', (await page.locator('#approach').count()))
console.log('rv count in approach:', await page.locator('#approach .rv').count())
console.log('all rv:', await page.locator('.rv').count())

const daniel = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await daniel.goto(`http://localhost:${port}/en/daniel-franklin/`, { waitUntil: 'networkidle' })
console.log('filter buttons:', await daniel.evaluate(() => Array.from(document.querySelectorAll('#skills button')).map((b) => b.getAttribute('aria-label'))))
await daniel.fill('#search', 'kafka')
await daniel.waitForTimeout(200)
console.log('cards after kafka:', await daniel.locator('#skills article').count())
await daniel.fill('#search', '')
await daniel.waitForTimeout(200)
console.log('cards after clear:', await daniel.locator('#skills article').count())
const button = daniel.locator('#skills button').nth(1)
console.log('clicking', await button.getAttribute('aria-label'))
console.log('layout:', await daniel.evaluate(() => {
  const b = document.querySelectorAll('#skills button')[1]
  const h2 = document.querySelector('#skills h2')
  const rect = (el) => { const r = el.getBoundingClientRect(); return { tag: el.tagName, x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), text: (el.textContent || '').slice(0, 30) } }
  return { button: rect(b), h2: rect(h2), parent: rect(b.parentElement), scrollY: window.scrollY }
}))
console.log('hit test:', await daniel.evaluate(() => {
  const b = document.querySelectorAll('#skills button')[1]
  const r = b.getBoundingClientRect()
  const at = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
  return { rect: { x: r.x, y: r.y, w: r.width, h: r.height }, at: at ? at.tagName + '.' + at.className : null, same: at === b }
}))
await daniel.evaluate(() => {
  window.__clicks = []
  const b = document.querySelectorAll('#skills button')[1]
  for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) {
    b.addEventListener(type, (e) => window.__clicks.push(type + ':' + e.defaultPrevented))
  }
})
await button.click()
await daniel.waitForTimeout(300)
console.log('cards after click:', await daniel.locator('#skills article').count())
console.log('events:', await daniel.evaluate(() => window.__clicks))
console.log('pressed:', await daniel.evaluate(() => Array.from(document.querySelectorAll('#skills button')).map((b) => b.getAttribute('aria-pressed'))))

await browser.close()
server.close()
