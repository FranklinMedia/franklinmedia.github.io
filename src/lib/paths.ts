import type { LocaleCode } from '@/i18n/config'

export const pagePaths = {
  'franklin-media': (locale: LocaleCode) => `/${locale}/`,
  'daniel-franklin': (locale: LocaleCode) => `/${locale}/daniel-franklin/`,
} as const

export type PageId = keyof typeof pagePaths

export function pageHref(page: PageId, locale: LocaleCode) {
  return pagePaths[page](locale)
}
