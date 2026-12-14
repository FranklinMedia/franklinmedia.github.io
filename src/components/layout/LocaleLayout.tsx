import { useEffect, useState } from 'react'
import { Outlet, useParams } from '@tanstack/react-router'
import { I18nextProvider } from 'react-i18next'

import { LocaleDocument } from '@/components/layout/LocaleDocument'
import { createI18n } from '@/i18n/init'
import type { LocaleCode } from '@/i18n/config'

/**
 * The locale layout. It owns the i18next instance for the route, so the
 * prerender and the browser agree on the language without a second request.
 */
export function LocaleLayout() {
  const { locale } = useParams({ from: '/$locale' })
  const code = locale as LocaleCode
  const [i18n] = useState(() => createI18n(code))

  useEffect(() => {
    void i18n.changeLanguage(code)
  }, [code, i18n])

  return (
    <I18nextProvider i18n={i18n}>
      <LocaleDocument locale={code} />
      <Outlet />
    </I18nextProvider>
  )
}
