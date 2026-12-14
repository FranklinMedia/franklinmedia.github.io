import { SectionKick } from '@/components/daniel/SectionKick'

interface ServicesProps {
  n: number
  kicker: string
  heading: string
  lead: string
  items: { title: string; blurb: string }[]
}

export function Services({ n, kicker, heading, lead, items }: ServicesProps) {
  return (
    <section id="services" className="pad pt-[clamp(90px,11vw,170px)]">
      <div className="mb-10">
        <SectionKick n={n} kicker={kicker} />
      </div>

      <h2
        className="disp rv text-[clamp(48px,7vw,112px)]"
        dangerouslySetInnerHTML={{ __html: heading }}
      />

      <p className="rv mt-6 max-w-[60ch] text-[18px] text-smoke">{lead}</p>

      <div className="mt-[clamp(32px,4vw,56px)] grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
        {items.map((item) => (
          <article key={item.title} className="rv flex flex-col bg-panel p-8">
            <h3 className="font-display text-[clamp(26px,2.6vw,40px)] font-extrabold uppercase leading-none tracking-[0.005em] th:leading-[1.3]">
              {item.title}
            </h3>
            <p className="mt-4 text-[15px] leading-[1.5] text-smoke th:leading-[1.7]">{item.blurb}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
