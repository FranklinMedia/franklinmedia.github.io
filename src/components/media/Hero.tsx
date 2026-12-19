import { Wordmark } from '@/components/Wordmark'

interface MediaHeroProps {
  title: string
  lead: string
  para1: string
  para2: string
}

/**
 * The Franklin Media hero. It carries the same dot-matrix wordmark as the
 * personal page: the wordmark is the brand statement on both.
 */
export function MediaHero({ title, lead, para1, para2 }: MediaHeroProps) {
  return (
    <section className="hero relative h-[100svh] min-h-[640px] overflow-x-clip max-[760px]:h-[88svh] max-[760px]:min-h-[560px]">
      <Wordmark />
      <h1 className="sr-only">{title}</h1>

      <div className="absolute inset-x-[var(--pad)] bottom-[clamp(24px,4vw,48px)] z-[2] grid grid-cols-[1.2fr_1fr_1fr_auto] items-end gap-6 text-[16px] max-[760px]:grid-cols-1 max-[760px]:gap-4">
        <div
          className="rv hero-lead font-display text-[clamp(26px,2.6vw,40px)] font-extrabold uppercase leading-[0.95] tracking-[0.005em] th:leading-[1.1]"
          dangerouslySetInnerHTML={{ __html: lead }}
        />
        <p className="rv max-w-[30ch] text-smoke">{para1}</p>
        <p className="rv max-w-[30ch] text-smoke">{para2}</p>
      </div>
    </section>
  )
}
