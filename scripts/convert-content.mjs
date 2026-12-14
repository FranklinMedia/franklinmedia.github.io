/**
 * One-off migration helper: turns the Hugo content files into the TypeScript
 * content modules the React site reads. Every language of an item lands in the
 * same file, keyed by locale, so a page and all its translations sit together.
 *
 *   node scripts/convert-content.mjs
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import matter from 'gray-matter'

const ROOT = new URL('..', import.meta.url).pathname
const CONTENT = join(ROOT, 'content')
const OUT = join(ROOT, 'src/content/daniel-franklin')

const LOCALES = ['en', 'th']

function readDir(dir) {
  return readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const raw = readFileSync(join(dir, file), 'utf8')
      const parsed = matter(raw)
      const locale = file.endsWith('.th.md') ? 'th' : 'en'
      const slug = file.replace(/\.th\.md$/, '').replace(/\.md$/, '')
      return { slug, locale, data: parsed.data, body: parsed.content.trim() }
    })
}

function byLocale(files) {
  const result = { en: [], th: [] }
  for (const file of files) result[file.locale].push(file)
  return result
}

function sortByWeight(a, b) {
  const wa = a.data.weight ?? 0
  const wb = b.data.weight ?? 0
  if (wa !== wb) return wa - wb
  return String(a.data.title).localeCompare(String(b.data.title))
}

function pick(data, keys) {
  const out = {}
  for (const key of keys) if (data[key] !== undefined) out[key] = data[key]
  return out
}

function ts(value, indent = 0) {
  return JSON.stringify(value, null, 2).split('\n').join(`\n${'  '.repeat(indent)}`)
}

function write(file, body) {
  mkdirSync(OUT, { recursive: true })
  writeFileSync(join(OUT, file), body)
  console.log(`wrote src/content/daniel-franklin/${file}`)
}

/* ---------- sections ---------- */

const sectionFiles = readDir(join(CONTENT, 'sections'))
const homeFiles = readDir(CONTENT).filter((file) => file.slug === '_index')

const sectionContent = {}
for (const locale of LOCALES) {
  const sections = {}
  for (const file of sectionFiles.filter((f) => f.locale === locale && f.slug !== '_index')) {
    sections[file.slug] = {
      ...pick(file.data, ['kicker', 'heading', 'lead', 'para1', 'para2', 'scroll', 'statement', 'availability', 'manifesto', 'manifesto_body']),
      steps: file.data.steps ?? undefined,
      chips: file.data.chips ?? undefined,
      paragraphs: file.body ? file.body.split(/\n\s*\n/).filter(Boolean) : undefined,
    }
    for (const key of Object.keys(sections[file.slug])) {
      if (sections[file.slug][key] === undefined) delete sections[file.slug][key]
    }
  }
  const home = homeFiles.find((f) => f.locale === locale)
  sectionContent[locale] = {
    meta: { title: home.data.title, description: home.data.description, keywords: home.data.keywords ?? [] },
    sections: (home.data.sections ?? []).map((section) => ({
      id: section.id,
      title: section.title,
      nav: Boolean(section.nav),
    })),
    hero: sections.hero,
    about: sections.about,
    skills: sections.skills,
    work: sections.work,
    examples: sections.examples,
    process: sections.process,
    contact: sections.contact,
  }
}

write(
  'sections.ts',
  `import type { LocaleCode, PageSections } from '../types'

/** Section copy for the Daniel Franklin page, every language in one file. */
export const sections = ${ts(sectionContent, 0)} as Record<LocaleCode, PageSections>
`,
)

/* ---------- skills ---------- */

const skillFiles = readDir(join(CONTENT, 'skills'))
const skillContent = {}
for (const locale of LOCALES) {
  const index = skillFiles.find((f) => f.locale === locale && f.slug === '_index')
  skillContent[locale] = {
    groups: (index?.data.groups ?? []).map((group) => ({ id: group.id, label: group.label })),
    skills: skillFiles
      .filter((f) => f.locale === locale && f.slug !== '_index')
      .sort(sortByWeight)
      .map((f) => pick(f.data, ['title', 'group', 'tag', 'blurb'])),
  }
}

write(
  'skills.ts',
  `import type { LocaleCode, SkillContent } from '../types'

/** The skill inventory for the Daniel Franklin page, every language in one file. */
export const skills = ${ts(skillContent, 0)} as Record<LocaleCode, SkillContent>
`,
)

/* ---------- engagements ---------- */

const engagementFiles = readDir(join(CONTENT, 'engagements'))
const engagements = {}
for (const locale of LOCALES) {
  engagements[locale] = engagementFiles
    .filter((f) => f.locale === locale && f.slug !== '_index')
    .sort(sortByWeight)
    .map((f) => pick(f.data, ['title', 'type', 'period', 'description', 'tags']))
}

write(
  'engagements.ts',
  `import type { Engagement, LocaleCode } from '../types'

/** Selected engagements for the Daniel Franklin page, every language in one file. */
export const engagements = ${ts(engagements, 0)} as Record<LocaleCode, Engagement[]>
`,
)

/* ---------- examples ---------- */

const exampleFiles = readDir(join(CONTENT, 'examples'))
const examples = {}
for (const locale of LOCALES) {
  examples[locale] = exampleFiles
    .filter((f) => f.locale === locale && f.slug !== '_index')
    .sort(sortByWeight)
    .map((f) => pick(f.data, ['title', 'blurb', 'video', 'poster', 'aspect', 'mode', 'captions']))
}

write(
  'examples.ts',
  `import type { Example, LocaleCode } from '../types'

/** Portfolio examples for the Daniel Franklin page, every language in one file. */
export const examples = ${ts(examples, 0)} as Record<LocaleCode, Example[]>
`,
)

/* ---------- page ---------- */

write(
  'index.ts',
  `import type { DanielFranklinContent, LocaleCode } from '../types'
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
`,
)
