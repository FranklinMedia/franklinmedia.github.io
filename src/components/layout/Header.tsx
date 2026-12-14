import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { cn } from '@/lib/utils'
import { getNavSolidAt } from '@/lib/nav-state'
import type { SectionDef } from '@/content/types'

interface HeaderProps {
  nav: SectionDef[]
  menuOpen: boolean
  onMenuToggle: () => void
  languageHref: string
  languageLabel: string
  languageHtmlLang: string
}

export function Header({
  nav,
  menuOpen,
  onMenuToggle,
  languageHref,
  languageLabel,
  languageHtmlLang,
}: HeaderProps) {
  const { t } = useTranslation()
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const update = () => setSolid(window.scrollY > getNavSolidAt())
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('nav:solid-at', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('nav:solid-at', update)
    }
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-6 px-[var(--pad)] py-4 text-white mix-blend-difference transition-[background-color,mix-blend-mode,color] duration-300 ease-[var(--ease-site)]',
        solid && 'bg-bg/88 text-bone mix-blend-normal backdrop-blur-[12px]',
      )}
    >
      <a href="#top" className="block leading-none">
        <span
          data-nav-logo
          role="img"
          aria-label="Franklin Media"
          className="block h-[34px] w-[104px] bg-[url('/logo.svg')] bg-contain bg-left bg-no-repeat"
        />
      </a>

      <ul className="hidden list-none gap-8 text-[15px] max-[760px]:hidden">
        {nav
          .filter((item) => item.nav)
          .map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="group relative block overflow-hidden"
                data-t={item.title}
              >
                <span className="block transition-transform duration-500 ease-[var(--ease-site)] group-hover:-translate-y-full">
                  {item.title}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-full block transition-transform duration-500 ease-[var(--ease-site)] group-hover:-translate-y-full"
                >
                  {item.title}
                </span>
              </a>
            </li>
          ))}
      </ul>

      <a
        href={languageHref}
        hrefLang={languageHtmlLang}
        lang={languageHtmlLang}
        className="font-display text-[15px] font-extrabold uppercase tracking-[0.05em] text-smoke transition-colors duration-300 ease-[var(--ease-site)] hover:text-acid"
      >
        {languageLabel}
      </a>

      <button
        type="button"
        onClick={onMenuToggle}
        aria-expanded={menuOpen}
        aria-controls="mnav"
        aria-label={menuOpen ? t('menu.close') : t('menu.open')}
        className="hidden cursor-pointer items-center gap-2.5 font-display text-[20px] font-extrabold uppercase tracking-[0.05em] leading-none py-2 pl-3 -my-2 max-[760px]:inline-flex"
      >
        <span
          aria-hidden="true"
          className={cn(
            'h-[9px] w-[9px] bg-acid transition-transform duration-700 ease-[var(--ease-site)]',
            menuOpen && 'rotate-[225deg]',
          )}
        />
        <span aria-hidden="true" className="block h-[1em] overflow-hidden">
          <span
            className={cn(
              'block h-[1em] leading-none transition-transform duration-700 ease-[var(--ease-site)]',
              menuOpen && '-translate-y-full',
            )}
          >
            Menu
          </span>
          <span
            className={cn(
              'block h-[1em] leading-none transition-transform duration-700 ease-[var(--ease-site)]',
              menuOpen && '-translate-y-full',
            )}
          >
            Close
          </span>
        </span>
      </button>
    </header>
  )
}
