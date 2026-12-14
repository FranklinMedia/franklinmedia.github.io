import { SectionKick } from '@/components/daniel/SectionKick'
import type { AboutContent } from '@/content/types'

interface AboutProps {
  n: number
  about: AboutContent
}

export function About({ n, about }: AboutProps) {
  const words = about.statement.split(' ')

  return (
    <section id="about" className="pad pt-[clamp(90px,11vw,170px)] pb-[clamp(60px,7vw,110px)]">
      <div className="mb-10">
        <SectionKick n={n} kicker={about.kicker} />
      </div>

      <p
        id="say"
        className="say max-w-[820px] text-[clamp(30px,3.9vw,58px)] font-normal leading-[1.1] tracking-[-0.02em] th:leading-[1.5]"
      >
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            <span
              data-lit="off"
              data-accent={/^craft/.test(word) ? 'true' : undefined}
              className="text-ink transition-colors duration-200 data-[lit=bone]:text-bone data-[lit=acid]:text-acid"
            >
              {word}
            </span>
            {index < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </p>

      <div className="rv mt-[clamp(40px,5vw,80px)] grid max-w-[1080px] grid-cols-2 gap-6 text-[16px] text-smoke max-[900px]:grid-cols-1">
        {about.paragraphs.map((paragraph, index) => (
          <p key={index} className={index === 0 ? 'text-bone' : undefined}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="rv mt-8 flex flex-wrap gap-2">
        {about.chips.map((chip) => (
          <span key={chip} className="bg-panel px-3.5 py-2 text-[14px] text-bone">
            {chip}
          </span>
        ))}
      </div>
    </section>
  )
}
