import { useParams } from '@tanstack/react-router'

import { About } from '@/components/daniel/About'
import { Contact } from '@/components/Contact'
import { Examples } from '@/components/daniel/Examples'
import { Hero } from '@/components/daniel/Hero'
import { Process } from '@/components/daniel/Process'
import { Skills } from '@/components/daniel/Skills'
import { Work } from '@/components/daniel/Work'
import { PageShell } from '@/components/layout/PageShell'
import { danielFranklin } from '@/content/daniel-franklin'
import type { LocaleCode } from '@/content/types'
import { useDocumentMeta } from '@/hooks/use-document-meta'
import { useScrollEffects } from '@/hooks/use-scroll-effects'

export function DanielFranklinPage() {
  const { locale } = useParams({ from: '/$locale' })
  const code = locale as LocaleCode
  const content = danielFranklin[code]

  useDocumentMeta('daniel-franklin', code, content.meta)
  useScrollEffects()

  return (
    <PageShell page="daniel-franklin" nav={content.sections} title={content.meta.title}>
      <Hero title={content.meta.title} hero={content.hero} />

      {content.sections.map((section, index) => {
        const n = index + 1
        switch (section.id) {
          case 'about':
            return <About key={section.id} n={n} about={content.about} />
          case 'skills':
            return (
              <Skills
                key={section.id}
                n={n}
                heading={content.skills}
                groups={content.skillGroups}
                skills={content.skillList}
              />
            )
          case 'work':
            return (
              <Work key={section.id} n={n} heading={content.work} engagements={content.engagements} />
            )
          case 'examples':
            return (
              <Examples key={section.id} n={n} heading={content.examples} examples={content.exampleList} />
            )
          case 'process':
            return <Process key={section.id} n={n} process={content.process} />
          case 'contact':
            return <Contact key={section.id} n={n} contact={content.contact} title={content.meta.title} />
          default:
            return null
        }
      })}
    </PageShell>
  )
}
