import { useTranslation } from 'react-i18next'

import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { site } from '@/content/site'
import type { SectionDef } from '@/content/types'

interface MobileMenuProps {
  nav: SectionDef[]
  title: string
  open: boolean
  onOpenChange: (open: boolean) => void
  languageHref: string
  languageLabel: string
  languageHtmlLang: string
}

export function MobileMenu({
  nav,
  title,
  open,
  onOpenChange,
  languageHref,
  languageLabel,
  languageHtmlLang,
}: MobileMenuProps) {
  const { t } = useTranslation()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        id="mnav"
        showCloseButton={false}
        className="inset-0 top-0 left-0 z-[29] grid h-[100svh] max-h-[100svh] w-full max-w-none translate-x-0 translate-y-0 content-start gap-0 overflow-y-auto rounded-none border-0 bg-bg p-[88px_var(--pad)_calc(24px+env(safe-area-inset-bottom,0px))] text-bone shadow-none duration-300 ease-[var(--ease-site)] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 sm:max-w-none"
      >
        <DialogTitle className="sr-only">{t('menu.label')}</DialogTitle>

        <p className="flex items-center justify-between gap-4 pb-4 text-sm text-smoke">
          <span className="flex items-center gap-3">
            <i className="inline-block h-2 w-2 bg-acid" />
            {t('menu.label')}
          </span>
          <span>{title}</span>
        </p>

        <nav aria-label={t('menu.label')}>
          <ol className="list-none border-t border-hairline">
            {nav.map((item, index) => (
              <li key={item.id} className="border-b border-hairline">
                <a
                  href={`#${item.id}`}
                  autoFocus={index === 0}
                  onClick={() => onOpenChange(false)}
                  className="group grid grid-cols-[36px_1fr_auto] items-center py-[13px] pb-2.5 text-bone"
                >
                  <span className="self-start pt-1.5 text-[13px] tabular-nums text-acid">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="block font-display text-[clamp(44px,12.4vw,64px)] font-black uppercase leading-[0.86] tracking-[-0.005em] transition-[transform,color] duration-300 ease-[var(--ease-site)] group-hover:translate-x-2.5 group-hover:text-acid th:leading-[1.35]">
                    {item.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[22px] text-acid opacity-0 transition-[opacity,transform] duration-500 ease-[var(--ease-site)] group-hover:translate-x-0 group-hover:opacity-100"
                  >
                    →
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-auto grid grid-cols-[1fr_auto] items-end gap-x-4 gap-y-3.5 pt-7 text-sm text-smoke">
          <a
            href={site.github}
            target="_blank"
            rel="noopener"
            className="col-span-2 justify-self-start border-b-2 border-acid pb-[3px] text-[21px] tracking-[-0.01em] text-bone"
          >
            {site.githubLabel}
          </a>
          <span>
            <a href={site.github} target="_blank" rel="noopener">
              GitHub ↗
            </a>
          </span>
          <span>
            <a href={languageHref} hrefLang={languageHtmlLang} lang={languageHtmlLang}>
              {languageLabel}
            </a>
          </span>
        </div>
      </DialogContent>
    </Dialog>
  )
}
