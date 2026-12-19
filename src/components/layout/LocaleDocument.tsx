import { useEffect } from 'react'

import { locales, type LocaleCode } from '@/i18n/config'

/** Keeps the document in step with the locale: the language attribute and
 *  direction on <html>, and the language key as a class on <body>, which is
 *  what the per-language styles hook onto. */
export function LocaleDocument({ locale }: { locale: LocaleCode }) {
  useEffect(() => {
    const entry = locales.find((item) => item.code === locale) ?? locales[0]
    const html = document.documentElement
    html.lang = entry.htmlLang
    html.dir = entry.dir
    const body = document.body
    for (const item of locales) body.classList.remove(item.code)
    body.classList.add(entry.code)
  }, [locale])

  return null
}
