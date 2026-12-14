import { Suspense } from 'react'
import { Writable } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import { RouterProvider } from '@tanstack/react-router'

import { danielFranklin } from '@/content/daniel-franklin'
import { franklinMedia } from '@/content/franklin-media'
import { site } from '@/content/site'
import { fontPreloads } from '@/assets/fonts'
import { buildDocumentMeta } from '@/lib/meta'
import { createAppRouter } from '@/router'
import type { LocaleCode } from '@/content/types'
import type { PageId } from '@/lib/paths'

/** Every route the site publishes, and the file it is written to. */
export const routeTable: {
  locale: LocaleCode
  page: PageId
  path: string
  file: string
}[] = [
  { locale: 'en', page: 'franklin-media', path: '/en/', file: 'en/index.html' },
  { locale: 'th', page: 'franklin-media', path: '/th/', file: 'th/index.html' },
  {
    locale: 'en',
    page: 'daniel-franklin',
    path: '/en/daniel-franklin/',
    file: 'en/daniel-franklin/index.html',
  },
  {
    locale: 'th',
    page: 'daniel-franklin',
    path: '/th/daniel-franklin/',
    file: 'th/daniel-franklin/index.html',
  },
]

export function metaFor(page: PageId, locale: LocaleCode) {
  return page === 'franklin-media'
    ? franklinMedia[locale].meta
    : danielFranklin[locale].meta
}

export { buildDocumentMeta, fontPreloads, site }

/**
 * Renders a route to HTML. The streaming renderer is used rather than
 * `renderToString`, because the router wraps the page in a Suspense boundary
 * and only the streaming renderer lays the boundary out the way the client
 * expects it.
 */
export async function render(url: string) {
  const router = createAppRouter({ url })
  await router.load()

  return new Promise<string>((resolve, reject) => {
    const { pipe } = renderToPipeableStream(<RouterProvider router={router} />, {
      onError(error) {
        reject(error)
      },
      onAllReady() {
        const chunks: Buffer[] = []
        const writable = new Writable({
          write(chunk, _encoding, callback) {
            chunks.push(Buffer.from(chunk))
            callback()
          },
        })
        writable.on('finish', () => resolve(Buffer.concat(chunks).toString('utf8')))
        pipe(writable)
      },
    })
  })
}
