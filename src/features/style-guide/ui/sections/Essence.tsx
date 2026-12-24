import { delay } from '@/shared/lib/delay'
import { ATTRIBUTES, PILLARS } from '../../data/essence'
import { Block } from '../Block'
import { Section } from '../Section'

export function Essence() {
  return (
    <Section id="essence" title="Brand essence">
      <p data-reveal className="mt-16 max-w-4xl font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.15] font-light tracking-[-0.025em]">
        We bring <em className="text-brass">calm</em> to the most stressful moments in a home, with work so precise it
        disappears into the walls.
      </p>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {PILLARS.map((p, i) => (
          <article key={p.title} data-reveal style={delay(i * 0.08)} className="border-t border-ink pt-6">
            <span className="font-mono text-xs text-brass">0{i + 1}</span>
            <h3 className="mt-4 font-display text-3xl tracking-[-0.02em] text-deep-tide">{p.title}</h3>
            <p className="mt-3 text-slate">{p.text}</p>
          </article>
        ))}
      </div>

      <Block title="Positioning" note="Who we are for, in one line.">
        <p className="font-display text-2xl leading-snug font-light text-deep-tide">
          For homeowners who expect the same standard from their plumber as from their architect.
        </p>
      </Block>

      <Block title="Character" note="Every trait has a shadow we steer clear of.">
        <dl className="grid border-t border-stone">
          {ATTRIBUTES.map(([is, isnt]) => (
            <div key={is} className="grid grid-cols-2 border-b border-stone py-3">
              <dt className="font-display text-xl">{is}</dt>
              <dd className="text-slate">
                not <span className="line-through decoration-signal/60">{isnt}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Block>
    </Section>
  )
}
