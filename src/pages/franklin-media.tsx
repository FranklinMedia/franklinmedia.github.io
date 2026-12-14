import { useParams } from '@tanstack/react-router'

import { Contact } from '@/components/Contact'
import { Approach } from '@/components/media/Approach'
import { MediaHero } from '@/components/media/Hero'
import { Services } from '@/components/media/Services'
import { PageShell } from '@/components/layout/PageShell'
import { franklinMedia } from '@/content/franklin-media'
import type { LocaleCode } from '@/content/types'
import { useDocumentMeta } from '@/hooks/use-document-meta'
import { useScrollEffects } from '@/hooks/use-scroll-effects'

export function FranklinMediaPage() {
  const { locale } = useParams({ from: '/$locale' })
  const code = locale as LocaleCode
  const content = franklinMedia[code]

  useDocumentMeta('franklin-media', code, content.meta)
  useScrollEffects()

  return (
    <PageShell page="franklin-media" nav={content.sections} title={content.meta.title}>
      <MediaHero
        kicker={content.hero.kicker}
        lead={content.hero.lead}
        para1={content.hero.para1}
        para2={content.hero.para2}
      />

      {content.sections.map((section, index) => {
        const n = index + 1
        switch (section.id) {
          case 'services':
            return (
              <Services
                key={section.id}
                n={n}
                kicker={content.services.kicker}
                heading={content.services.heading}
                lead={content.services.lead}
                items={content.services.items}
              />
            )
          case 'approach':
            return (
              <Approach
                key={section.id}
                n={n}
                kicker={content.approach.kicker}
                heading={content.approach.heading}
                steps={content.approach.steps}
              />
            )
          case 'contact':
            return (
              <Contact
                key={section.id}
                n={n}
                contact={content.contact}
                title={content.meta.title}
              />
            )
          default:
            return null
        }
      })}
    </PageShell>
  )
}
