import { site } from '@/content/site'
import { locales, type LocaleCode } from '@/i18n/config'
import { pageHref, type PageId } from '@/lib/paths'

export interface PageMeta {
  title: string
  description: string
  keywords?: string[]
}

export function absoluteUrl(path: string) {
  return new URL(path, site.baseUrl).toString()
}

export interface DocumentMeta {
  title: string
  description: string
  keywords: string
  canonical: string
  alternates: { hreflang: string; href: string }[]
  og: {
    title: string
    description: string
    image: string
    url: string
    locale: string
    alternateLocales: string[]
  }
}

export function buildDocumentMeta(page: PageId, locale: LocaleCode, meta: PageMeta): DocumentMeta {
  const canonical = absoluteUrl(pageHref(page, locale))
  return {
    title: meta.title,
    description: meta.description,
    keywords: (meta.keywords ?? []).join(', '),
    canonical,
    alternates: locales.map((entry) => ({
      hreflang: entry.htmlLang,
      href: absoluteUrl(pageHref(page, entry.code)),
    })),
    og: {
      title: meta.title,
      description: site.ogDescription[locale],
      image: absoluteUrl(site.image),
      url: canonical,
      locale: localeMetaLocale(locale),
      alternateLocales: locales
        .filter((entry) => entry.code !== locale)
        .map((entry) => localeMetaLocale(entry.code)),
    },
  }
}

function localeMetaLocale(locale: LocaleCode) {
  return locale === 'th' ? 'th_TH' : 'en_GB'
}
