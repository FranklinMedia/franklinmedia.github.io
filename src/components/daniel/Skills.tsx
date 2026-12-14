import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Search } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { SectionKick } from '@/components/daniel/SectionKick'
import type { HeadingContent, Skill, SkillGroup } from '@/content/types'

interface SkillsProps {
  n: number
  heading: HeadingContent
  groups: SkillGroup[]
  skills: Skill[]
}

interface FilterButtonProps {
  label: string
  count: number
  pressed: boolean
  ariaLabel: string
  onClick: () => void
}

function FilterButton({ label, count, pressed, ariaLabel, onClick }: FilterButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      aria-pressed={pressed}
      aria-label={ariaLabel}
      onClick={onClick}
      className={cn(
        'group h-[34px] appearance-none rounded-none px-3.5 font-body text-[13px] font-medium shadow-[inset_0_0_0_1.5px_var(--color-dim)] transition-[color,box-shadow] duration-300',
        pressed
          ? 'bg-acid text-bg shadow-[inset_0_0_0_1.5px_var(--color-acid)]'
          : 'bg-transparent text-smoke hover:bg-transparent hover:text-bone hover:shadow-[inset_0_0_0_1.5px_var(--color-acid)]',
      )}
    >
      {label}{' '}
      <b
        className={cn(
          'font-display text-[15px] font-extrabold',
          pressed ? 'text-bg/55' : 'text-dim group-hover:text-smoke',
        )}
      >
        {count}
      </b>
    </Button>
  )
}

export function Skills({ n, heading, groups, skills }: SkillsProps) {
  const { t } = useTranslation()
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')

  const total = skills.length
  const search = query.trim().toLowerCase()

  const visible = useMemo(() => {
    return skills.filter((skill) => {
      const inCategory = category === 'all' || skill.group === category
      const inSearch =
        !search ||
        `${skill.title} ${skill.blurb} ${skill.tag}`.toLowerCase().includes(search)
      return inCategory && inSearch
    })
  }, [skills, category, search])

  const shown = visible.length

  return (
    <section id="skills" className="pad pt-[clamp(90px,11vw,170px)]">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="mb-5">
            <SectionKick n={n} kicker={heading.kicker} />
          </div>
          <h2
            className="disp rv text-[clamp(48px,7vw,112px)]"
            dangerouslySetInnerHTML={{ __html: heading.heading }}
          />
        </div>
        <div className="rv font-display text-[28px] font-extrabold text-smoke">
          <b className="text-bone">{String(shown).padStart(2, '0')}</b>{' '}
          <span className="opacity-60">
            / {total} {t('skills.shown')}
          </span>
        </div>
      </div>

      <div className="flex w-full flex-wrap items-center gap-3">
        <div role="group" aria-label={t('skills.filter')} className="flex flex-wrap gap-2">
          <FilterButton
            label={t('skills.all')}
            count={total}
            pressed={category === 'all'}
            ariaLabel={`${t('skills.all')}, ${total} ${t('skills.shown')}`}
            onClick={() => setCategory('all')}
          />
          {groups.map((group) => {
            const count = skills.filter((skill) => skill.group === group.id).length
            return (
              <FilterButton
                key={group.id}
                label={group.label}
                count={count}
                pressed={category === group.id}
                ariaLabel={`${group.label}, ${count} skills`}
                onClick={() => setCategory(group.id)}
              />
            )
          })}
        </div>

        <div className="relative ml-auto max-[900px]:ml-0 max-[900px]:w-full">
          <label className="sr-only" htmlFor="search">
            {t('skills.search')}
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-[13px] top-1/2 h-[14px] w-[14px] -translate-y-1/2 text-smoke"
          />
          <Input
            id="search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('skills.search')}
            autoComplete="off"
            className="h-[34px] w-[230px] rounded-none border-0 bg-panel pl-9 pr-3.5 font-body text-[14px] text-bone shadow-[inset_0_0_0_1.5px_var(--color-dim)] transition-shadow duration-300 placeholder:text-smoke focus-visible:border-0 focus-visible:ring-0 focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-acid)] max-[900px]:w-full"
          />
        </div>
      </div>

      <div id="skill-groups">
        {groups.map((group) => {
          const groupSkills = visible.filter((skill) => skill.group === group.id)
          if (groupSkills.length === 0) return null
          return (
            <div key={group.id} data-group={group.id} className="mt-[clamp(36px,4vw,56px)]">
              <div className="flex items-center gap-4">
                <h3 className="font-display text-[20px] font-extrabold uppercase tracking-[0.02em] text-bone th:leading-[1.45]">
                  {group.label}
                </h3>
                <span className="h-px flex-1 bg-dim" />
                <span className="font-display text-[18px] font-extrabold text-acid">
                  {groupSkills.length}
                </span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 max-[900px]:grid-cols-2 max-[760px]:grid-cols-1">
                {groupSkills.map((skill) => (
                  <article
                    key={skill.title}
                    className="flex flex-col gap-2.5 bg-panel p-[26px]"
                  >
                    <span className="font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-acid">
                      {skill.tag}
                    </span>
                    <h4 className="font-display text-[26px] font-extrabold uppercase leading-none tracking-[0.005em] th:leading-[1.45]">
                      {skill.title}
                    </h4>
                    <p className="text-[15px] leading-[1.5] text-smoke">{skill.blurb}</p>
                  </article>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {shown === 0 && <p className="py-15 text-center text-smoke">{t('skills.empty')}</p>}
    </section>
  )
}
