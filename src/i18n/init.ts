import { createInstance } from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from './locales/en'
import th from './locales/th'
import { defaultLocale, type LocaleCode } from './config'

export const resources = {
  en: { translation: en },
  th: { translation: th },
} as const

/** One instance per render. The prerender step renders every locale in the
 *  same process, so the instance cannot be a module-level singleton. */
export function createI18n(locale: LocaleCode) {
  const instance = createInstance()
  instance.use(initReactI18next).init({
    lng: locale,
    fallbackLng: defaultLocale,
    resources,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  })
  return instance
}
