import { useEffect } from 'react'

import { locales, type LocaleCode } from '@/i18n/config'

/** Keeps <html> in step with the locale: the language attribute, the
 *  direction and the `lang-th` class the Thai line heights hook onto. */
export function LocaleDocument({ locale }: { locale: LocaleCode }) {
  useEffect(() => {
    const entry = locales.find((item) => item.code === locale) ?? locales[0]
    const html = document.documentElement
    html.lang = entry.htmlLang
    html.dir = entry.dir
    html.classList.toggle('lang-th', entry.code === 'th')
  }, [locale])

  return null
}
