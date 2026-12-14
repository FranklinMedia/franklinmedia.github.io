import { SectionKick } from '@/components/daniel/SectionKick'

interface MediaHeroProps {
  kicker: string
  lead: string
  para1: string
  para2: string
}

/** The Franklin Media hero: the lead, the two paragraphs and the page mark. */
export function MediaHero({ kicker, lead, para1, para2 }: MediaHeroProps) {
  return (
    <section className="hero relative flex min-h-[78svh] flex-col justify-end px-[var(--pad)] pb-[clamp(24px,4vw,48px)] pt-[clamp(140px,16vw,220px)]">
      <div className="mb-8">
        <SectionKick n={1} kicker={kicker} />
      </div>

      <div className="grid grid-cols-[1.7fr_1fr_1fr] items-end gap-6 max-[760px]:grid-cols-1 max-[760px]:gap-4">
        <div
          className="rv hero-lead font-display text-[clamp(30px,3.4vw,52px)] font-extrabold uppercase leading-[0.95] tracking-[0.005em] th:leading-[1.4]"
          dangerouslySetInnerHTML={{ __html: lead }}
        />
        <p className="rv max-w-[30ch] text-smoke">{para1}</p>
        <p className="rv max-w-[30ch] text-smoke">{para2}</p>
      </div>
    </section>
  )
}
