import type { LocaleCode } from '@/i18n/config'

export type { LocaleCode }

export interface SiteMeta {
  title: string
  description: string
  keywords: string[]
}

export interface SectionDef {
  id: string
  title: string
  nav: boolean
}

export interface HeroContent {
  lead: string
  para1: string
  para2: string
  scroll: string
}

export interface AboutContent {
  kicker: string
  statement: string
  paragraphs: string[]
  chips: string[]
}

export interface HeadingContent {
  kicker: string
  heading: string
}

export interface ProcessStep {
  n: string
  title: string
  body: string
  tag: string
}

export interface ProcessContent {
  kicker: string
  steps: ProcessStep[]
  manifesto: string
  manifesto_body: string
}

export interface ContactContent {
  kicker: string
  heading: string
  availability: string
}

export interface PageSections {
  meta: SiteMeta
  sections: SectionDef[]
  hero: HeroContent
  about: AboutContent
  skills: HeadingContent
  work: HeadingContent
  examples: HeadingContent
  process: ProcessContent
  contact: ContactContent
}

export interface Skill {
  title: string
  group: string
  tag: string
  blurb: string
}

export interface SkillGroup {
  id: string
  label: string
}

export interface SkillContent {
  groups: SkillGroup[]
  skills: Skill[]
}

export interface Engagement {
  title: string
  type: string
  period: string
  description: string
  tags: string[]
}

export interface Example {
  title: string
  blurb: string
  video: string
  poster: string
  aspect?: string
  mode?: 'click' | 'autoplay' | 'hover'
  captions?: string
}

export interface DanielFranklinContent extends PageSections {
  skillGroups: SkillGroup[]
  skillList: Skill[]
  engagements: Engagement[]
  exampleList: Example[]
}

export interface FranklinMediaContent {
  meta: SiteMeta
  sections: SectionDef[]
  hero: {
    kicker: string
    lead: string
    para1: string
    para2: string
  }
  services: HeadingContent & {
    lead: string
    items: { title: string; blurb: string }[]
  }
  approach: HeadingContent & {
    steps: ProcessStep[]
  }
  contact: ContactContent
}
