import { useTranslation } from 'react-i18next'

import { SectionKick } from '@/components/daniel/SectionKick'
import { site } from '@/content/site'
import type { ContactContent } from '@/content/types'

interface ContactProps {
  n: number
  contact: ContactContent
  title: string
}

export function Contact({ n, contact, title }: ContactProps) {
  const { t } = useTranslation()

  return (
    <section id="contact" className="contact pad pt-[clamp(90px,11vw,170px)] pb-8">
      <div className="mb-6">
        <SectionKick n={n} kicker={contact.kicker} />
      </div>

      <h2
        className="disp contact-title text-[clamp(64px,13vw,220px)]"
        dangerouslySetInnerHTML={{ __html: contact.heading }}
      />

      <div className="mt-14 grid grid-cols-12 items-center gap-6 max-[900px]:grid-cols-1">
        <p className="rv col-span-5 text-smoke max-[900px]:col-span-1">{contact.availability}</p>

{/*
        <a
          href={site.github}
          className="rv group relative col-span-5 justify-self-start text-[clamp(24px,2.6vw,40px)] tracking-[-0.02em]"
        >
          {site.githubLabel}
          <span className="absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-100 bg-acid transition-transform duration-700 ease-[var(--ease-site)] group-hover:origin-right group-hover:scale-x-0" />
        </a>
*/}

        <a
           href={`mailto:${site.email}`}
           className="rv group relative col-span-5 justify-self-start text-[clamp(24px,2.6vw,40px)] tracking-[-0.02em]"
        >
          {site.email}
        </a>

        <a
          href={site.github}
          className="rv col-span-2 grid aspect-square w-[clamp(140px,11vw,176px)] place-items-center justify-self-end rounded-full bg-acid text-center text-[16px] font-medium leading-[1.2] text-bg max-[900px]:col-span-1 max-[900px]:justify-self-start"
        >
          {t('contact.open')}
        </a>
      </div>

{/*
      <div className="mt-10 flex flex-wrap gap-7 text-[16px]">
        <a
          href={site.github}
          target="_blank"
          rel="noopener"
          className="text-smoke transition-colors duration-300 hover:text-acid"
        >
          GitHub ↗
        </a>
      </div>
*/}

      <div className="mt-[clamp(60px,7vw,110px)] flex flex-wrap justify-between gap-4 text-[14px] text-smoke">
        <span>{title}</span>
        <a href="#top">{t('contact.back_to_top')} ↑</a>
      </div>
    </section>
  )
}
