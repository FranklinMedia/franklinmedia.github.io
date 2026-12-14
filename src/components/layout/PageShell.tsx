import { useEffect, useState, type ReactNode } from 'react'
import { useParams } from '@tanstack/react-router'

import { CustomCursor } from '@/components/layout/CustomCursor'
import { Header } from '@/components/layout/Header'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { SkipLink } from '@/components/layout/SkipLink'
import { locales, type LocaleCode } from '@/i18n/config'
import { pageHref, type PageId } from '@/lib/paths'
import type { SectionDef } from '@/content/types'

interface PageShellProps {
  page: PageId
  nav: SectionDef[]
  title: string
  children: ReactNode
}

export function PageShell({ page, nav, title, children }: PageShellProps) {
  const { locale } = useParams({ from: '/$locale' })
  const code = locale as LocaleCode
  const other = locales.find((entry) => entry.code !== code) ?? locales[0]
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('mn-open', menuOpen)
    // Lenis keeps scrolling the page behind the overlay unless it is stopped.
    const lenis = (window as Window & { __lenis?: { stop: () => void; start: () => void } }).__lenis
    if (menuOpen) lenis?.stop()
    else lenis?.start()
    return () => document.documentElement.classList.remove('mn-open')
  }, [menuOpen])

  return (
    <>
      <SkipLink />
      <Header
        nav={nav}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((open) => !open)}
        languageHref={pageHref(page, other.code)}
        languageLabel={other.label}
        languageHtmlLang={other.htmlLang}
      />
      <MobileMenu
        nav={nav}
        title={title}
        open={menuOpen}
        onOpenChange={setMenuOpen}
        languageHref={pageHref(page, other.code)}
        languageLabel={other.label}
        languageHtmlLang={other.htmlLang}
      />
      <main id="content">{children}</main>
      <CustomCursor />
    </>
  )
}
