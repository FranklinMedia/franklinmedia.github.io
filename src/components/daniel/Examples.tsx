import { SectionKick } from '@/components/daniel/SectionKick'
import { VideoPlayer } from '@/components/daniel/VideoPlayer'
import type { Example, HeadingContent } from '@/content/types'

interface ExamplesProps {
  n: number
  heading: HeadingContent
  examples: Example[]
}

/**
 * The portfolio examples. The row is justified: every frame has the same
 * height and the width follows from the ratio the example asks for, so a
 * portrait clip sits narrow next to a landscape one.
 */
export function Examples({ n, heading, examples }: ExamplesProps) {
  return (
    <section id="examples" className="pad pt-[clamp(90px,11vw,170px)]">
      <div className="mb-10">
        <SectionKick n={n} kicker={heading.kicker} />
      </div>

      <h2
        className="disp rv text-[clamp(48px,7vw,112px)]"
        dangerouslySetInnerHTML={{ __html: heading.heading }}
      />

      <div className="mt-[clamp(32px,4vw,56px)] flex flex-wrap items-start gap-5">
        {examples.map((example) => (
          <article
            key={example.title}
            className="ex rv flex w-[max(240px,calc(var(--vp-h)*var(--vp-ratio,1.7778)))] max-w-full flex-none flex-col bg-panel p-3.5 [--vp-h:clamp(220px,26vw,360px)] max-[900px]:w-full"
          >
            <VideoPlayer
              src={example.video}
              poster={example.poster}
              mode={example.mode}
              aspect={example.aspect}
              captions={example.captions}
              label={example.title}
              className="mx-auto h-[var(--vp-h)] w-[calc(var(--vp-h)*var(--vp-ratio,1.7778))] max-[900px]:h-auto max-[900px]:w-full"
            />
            <h3 className="my-5 px-2 font-display text-[26px] font-extrabold uppercase leading-none th:leading-[1.45]">
              {example.title}
            </h3>
            <p className="px-2 pb-2.5 text-[15px] text-smoke">{example.blurb}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
