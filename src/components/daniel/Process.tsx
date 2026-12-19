import { SectionKick } from '@/components/daniel/SectionKick'
import type { ProcessContent } from '@/content/types'

interface ProcessProps {
  n: number
  process: ProcessContent
}

export function Process({ n, process }: ProcessProps) {
  return (
    <section id="process" className="process pad pt-[clamp(90px,11vw,170px)]">
      <div className="mb-12">
        <SectionKick n={n} kicker={process.kicker} />
      </div>

      <div className="grid grid-cols-3 gap-5 max-[900px]:grid-cols-1">
        {process.steps.map((step) => (
          <div
            key={step.n}
            className="rv flex min-h-[380px] flex-col bg-panel p-8 max-[900px]:min-h-0 max-[900px]:p-6"
          >
            <span className="font-display text-[96px] font-black leading-[0.8] text-acid max-[900px]:text-[72px]">
              {step.n}
            </span>
            <h3 className="my-auto mb-4 pt-16 font-display text-[44px] font-extrabold uppercase leading-[0.9] th:leading-[1.35] max-[900px]:mb-3 max-[900px]:pt-10 max-[900px]:text-[38px]">
              {step.title}
            </h3>
            <p className="text-[15px] text-smoke th:leading-[1.7]">{step.body}</p>
            <span className="mt-5 text-[13px] text-bone">{step.tag}</span>
          </div>
        ))}
      </div>

      <div className="mt-[clamp(60px,7vw,110px)] grid grid-cols-12 gap-6 max-[900px]:grid-cols-1">
        <h3
          className="rv manifesto-title col-span-8 font-display text-[clamp(44px,6.2vw,100px)] font-black uppercase leading-[0.88] th:leading-[1.32] max-[900px]:col-span-1"
          dangerouslySetInnerHTML={{ __html: process.manifesto }}
        />
        <p className="rv col-span-4 self-end text-smoke th:leading-[1.7] max-[900px]:col-span-1">
          {process.manifesto_body}
        </p>
      </div>
    </section>
  )
}
