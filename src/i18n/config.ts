export const locales = [
  { code: 'en', label: 'English', htmlLang: 'en-GB', dir: 'ltr' },
  { code: 'th', label: 'ไทย', htmlLang: 'th', dir: 'ltr' },
] as const

export type LocaleCode = (typeof locales)[number]['code']

export const defaultLocale: LocaleCode = 'en'

export function isLocale(value: string | undefined): value is LocaleCode {
  return locales.some((locale) => locale.code === value)
}

export function localeMeta(value: string) {
  return locales.find((locale) => locale.code === value) ?? locales[0]
}
