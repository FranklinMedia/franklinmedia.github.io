import { useTranslation } from 'react-i18next'

export function SkipLink() {
  const { t } = useTranslation()

  return (
    <a
      href="#content"
      className="fixed left-[var(--pad)] top-2.5 z-[80] -translate-y-[180%] bg-acid px-4 py-2.5 text-[15px] font-medium text-bg transition-transform duration-300 ease-[var(--ease-site)] focus:translate-y-0"
    >
      {t('skip.other')}
    </a>
  )
}
