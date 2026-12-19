import { useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { SectionKick } from '@/components/daniel/SectionKick'
import { usePinnedTrack } from '@/hooks/use-pinned-track'
import { cn } from '@/lib/utils'
import { useMediaQuery, usePrefersReducedMotion } from '@/hooks/use-media-query'
import type { Engagement, HeadingContent } from '@/content/types'

interface WorkProps {
  n: number
  heading: HeadingContent
  engagements: Engagement[]
}

export function Work({ n, heading, engagements }: WorkProps) {
  const { t } = useTranslation()
  const trackRef = useRef<HTMLDivElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLElement>(null)
  const wide = useMediaQuery('(min-width:761px)')
  const reduce = usePrefersReducedMotion()
  const pinned = wide && !reduce

  usePinnedTrack({ trackRef, pinRef, counterRef, enabled: pinned })

  const count = engagements.length

  return (
    <section id="work" className="pt-[clamp(90px,11vw,170px)]">
      <div className="pad mb-12 flex flex-wrap items-end justify-between gap-6 max-[760px]:flex-col max-[760px]:items-start max-[760px]:mb-8">
        <div>
          <div className="mb-5">
            <SectionKick n={n} kicker={heading.kicker} />
          </div>
          <h2
            className="disp rv text-[clamp(56px,9vw,150px)]"
            dangerouslySetInnerHTML={{ __html: heading.heading }}
          />
        </div>
        {pinned && (
          <div className="rv font-display text-[28px] font-extrabold text-smoke">
            <b ref={counterRef} className="text-acid">
              01
            </b>{' '}
            / <span>{String(count).padStart(2, '0')}</span>
          </div>
        )}
      </div>

      <div
        ref={pinRef}
        className={
          pinned
            ? 'pin flex h-[100svh] items-center overflow-hidden'
            : 'pin block h-auto overflow-x-auto'
        }
      >
        <div
          ref={trackRef}
          className={
            pinned
              ? 'track flex w-max gap-5 px-[var(--pad)] will-change-transform'
              : 'track flex flex-col gap-4 px-[var(--pad)]'
          }
        >
          {engagements.map((engagement, index) => (
            <article
              key={engagement.title}
              data-cursor-label={t('read.label')}
              className="card group relative isolate flex h-[min(74svh,660px)] w-[clamp(320px,36vw,540px)] flex-none cursor-pointer flex-col justify-between overflow-hidden bg-panel p-8 text-bone transition-colors duration-500 hover:text-bg max-[760px]:h-auto max-[760px]:min-h-[320px] max-[760px]:w-full max-[760px]:p-6"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 translate-y-full bg-acid transition-transform duration-800 ease-[var(--ease-site)] group-hover:translate-y-0"
              />

              <div className="flex items-start justify-between text-[15px] text-smoke transition-colors duration-500 group-hover:text-[#26290f]">
                <span>{engagement.type}</span>
                <span>
                  {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </span>
              </div>

              <span className="font-display text-[clamp(140px,15vw,240px)] font-black leading-[0.75] text-transparent text-stroke-dim transition-[transform,-webkit-text-stroke-color] duration-700 ease-[var(--ease-site)] group-hover:-translate-y-2 group-hover:text-stroke-ink max-[760px]:text-[112px]">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div>
                <h3 className="mb-3 font-display text-[clamp(44px,4.2vw,68px)] font-black uppercase leading-[0.86] th:leading-[1.1] max-[760px]:text-[44px] max-[760px]:mb-2.5">
                  {engagement.title}
                </h3>
                <p className="mb-4 text-[20px] leading-[1.25] th:leading-[1.45] max-[760px]:text-[18px] max-[760px]:mb-3">
                  {engagement.period}
                </p>
                <p
                  className={cn(
                    'text-[15px] leading-[1.5] text-smoke transition-[max-height,opacity,color] duration-700 ease-[var(--ease-site)] group-hover:text-[#26290f] th:leading-[1.75]',
                    pinned
                      ? 'max-h-0 overflow-hidden opacity-0 group-hover:max-h-[220px] group-hover:opacity-100'
                      : 'max-h-none opacity-100',
                  )}
                >
                  {engagement.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 max-[760px]:mt-3">
                  {engagement.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-card-tag px-3 py-1.5 text-[13px] transition-colors duration-500 group-hover:bg-bg/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
