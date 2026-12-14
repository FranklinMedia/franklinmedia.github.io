import { useEffect } from 'react'

import type { LocaleCode } from '@/i18n/config'
import { buildDocumentMeta, type PageMeta } from '@/lib/meta'
import type { PageId } from '@/lib/paths'

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.content = content
}

function setLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`
  let element = document.head.querySelector<HTMLLinkElement>(selector)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    if (hreflang) element.setAttribute('hreflang', hreflang)
    document.head.appendChild(element)
  }
  element.href = href
}

/** Keeps the document head in step with the route. The prerender writes the
 *  same values into the static HTML, so the first paint is already correct. */
export function useDocumentMeta(page: PageId, locale: LocaleCode, meta: PageMeta) {
  useEffect(() => {
    const built = buildDocumentMeta(page, locale, meta)

    document.title = built.title
    setMeta('name', 'description', built.description)
    setMeta('name', 'keywords', built.keywords)
    setMeta('property', 'og:title', built.og.title)
    setMeta('property', 'og:description', built.og.description)
    setMeta('property', 'og:image', built.og.image)
    setMeta('property', 'og:url', built.og.url)
    setMeta('property', 'og:locale', built.og.locale)
    setMeta('name', 'twitter:title', built.og.title)
    setMeta('name', 'twitter:description', built.og.description)
    setMeta('name', 'twitter:image', built.og.image)
    setLink('canonical', built.canonical)
    for (const alternate of built.alternates) {
      setLink('alternate', alternate.href, alternate.hreflang)
    }
  }, [page, locale, meta.title, meta.description, meta.keywords])
}
