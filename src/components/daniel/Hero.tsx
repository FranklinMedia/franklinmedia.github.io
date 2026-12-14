import { useRef } from 'react'

import { useDotMatrix } from '@/hooks/use-dot-matrix'
import type { HeroContent } from '@/content/types'

interface HeroProps {
  title: string
  hero: HeroContent
}

export function Hero({ title, hero }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useDotMatrix(canvasRef, '/logo.svg')

  return (
    <section className="hero relative h-[100svh] min-h-[640px] overflow-x-clip max-[760px]:h-[88svh] max-[760px]:min-h-[560px]">
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 z-[1] block h-full w-full" />
      <h1 className="sr-only">{title}</h1>

      <div className="absolute inset-x-[var(--pad)] bottom-[clamp(24px,4vw,48px)] z-[2] grid grid-cols-[1.2fr_1fr_1fr_auto] items-end gap-6 text-[16px] max-[760px]:grid-cols-1 max-[760px]:gap-4">
        <div
          className="rv hero-lead font-display text-[clamp(26px,2.6vw,40px)] font-extrabold uppercase leading-[0.95] tracking-[0.005em] th:leading-[1.4]"
          dangerouslySetInnerHTML={{ __html: hero.lead }}
        />
        <p className="rv max-w-[30ch] text-smoke">{hero.para1}</p>
        <p className="rv max-w-[30ch] text-smoke">{hero.para2}</p>
        <div className="rv flex items-center gap-2.5 text-smoke max-[760px]:hidden">
          <i className="relative block h-11 w-px overflow-hidden bg-dim after:absolute after:left-0 after:top-[-100%] after:h-full after:w-px after:bg-acid after:animate-drip" />
          {hero.scroll}
        </div>
      </div>
    </section>
  )
}
