import { SectionKick } from '@/components/daniel/SectionKick'
import type { ProcessStep } from '@/content/types'

interface ApproachProps {
  n: number
  kicker: string
  heading: string
  steps: ProcessStep[]
}

export function Approach({ n, kicker, heading, steps }: ApproachProps) {
  return (
    <section id="approach" className="pad pt-[clamp(90px,11vw,170px)]">
      <div className="mb-10">
        <SectionKick n={n} kicker={kicker} />
      </div>

      <h2
        className="disp rv text-[clamp(48px,7vw,112px)]"
        dangerouslySetInnerHTML={{ __html: heading }}
      />

      <div className="mt-[clamp(32px,4vw,56px)] grid grid-cols-3 gap-5 max-[900px]:grid-cols-1">
        {steps.map((step) => (
          <div
            key={step.n}
            className="step rv flex min-h-[320px] flex-col bg-panel p-8 max-[900px]:min-h-0 max-[900px]:p-6"
          >
            <span className="font-display text-[96px] font-black leading-[0.8] text-acid max-[900px]:text-[72px]">
              {step.n}
            </span>
            <h3 className="my-auto mb-4 pt-16 font-display text-[40px] font-extrabold uppercase leading-[0.9] th:leading-[1.35] max-[900px]:mb-3 max-[900px]:pt-10 max-[900px]:text-[34px]">
              {step.title}
            </h3>
            <p className="text-[15px] text-smoke th:leading-[1.7]">{step.body}</p>
            <span className="mt-5 text-[13px] text-bone">{step.tag}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
