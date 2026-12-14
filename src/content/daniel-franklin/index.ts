import type { DanielFranklinContent, LocaleCode } from '../types'
import { engagements } from './engagements'
import { examples } from './examples'
import { sections } from './sections'
import { skills } from './skills'

const build = (locale: LocaleCode): DanielFranklinContent => ({
  ...sections[locale],
  skillGroups: skills[locale].groups,
  skillList: skills[locale].skills,
  engagements: engagements[locale],
  exampleList: examples[locale],
})

/** The Daniel Franklin page, every language in one file. */
export const danielFranklin: Record<LocaleCode, DanielFranklinContent> = {
  en: build('en'),
  th: build('th'),
}
