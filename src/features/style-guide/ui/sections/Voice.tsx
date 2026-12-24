import { Check, X } from 'lucide-react'
import { delay } from '@/shared/lib/delay'
import { MECHANICS, PRINCIPLES, WORDS } from '../../data/voice'
import { Block } from '../Block'
import { Section } from '../Section'

export function Voice() {
  return (
    <Section
      id="voice"
      title="Voice & tone"
      lede="We write the way our best plumber speaks at a customer’s door: unhurried, specific, and kind."
    >
      <div className="mt-16 grid gap-4 lg:grid-cols-3">
        {PRINCIPLES.map((p, i) => (
          <article key={p.title} data-reveal style={delay(i * 0.08)} className="flex flex-col gap-3 rounded-md border border-stone bg-paper p-7">
            <h3 className="font-display text-[1.55rem] leading-tight tracking-[-0.02em] text-deep-tide">{p.title}</h3>
            <p className="mb-3 text-[0.92rem] text-slate">{p.text}</p>
            <div className="grid grid-cols-[auto_1fr] gap-3 rounded-sm bg-moss/9 px-4 py-3 text-[0.88rem]">
              <Check size={16} className="mt-0.5 text-moss" aria-hidden />
              {p.say}
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-3 rounded-sm bg-signal/6 px-4 py-3 text-[0.88rem] text-slate">
              <X size={16} className="mt-0.5 text-signal" aria-hidden />
              {p.avoid}
            </div>
          </article>
        ))}
      </div>

      <Block title="Vocabulary" note="Small word choices carry the brand.">
        <div className="grid gap-8 sm:grid-cols-2">
          {(['use', 'avoid'] as const).map((kind) => (
            <div key={kind}>
              <h4 className="eyebrow mb-4 text-slate">{kind === 'use' ? 'We say' : 'We avoid'}</h4>
              <ul className="flex flex-wrap gap-2">
                {WORDS[kind].map((w) => (
                  <li
                    key={w}
                    className={`rounded-full border border-stone px-3.5 py-1.5 font-display text-[1.05rem] ${
                      kind === 'avoid' ? 'text-slate line-through decoration-signal/70' : ''
                    }`}
                  >
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Mechanics" note="Consistency is a form of precision.">
        <dl className="border-t border-stone">
          {MECHANICS.map(([term, rule]) => (
            <div key={term} className="grid gap-1 border-b border-stone py-4 sm:grid-cols-[9rem_1fr] sm:gap-5">
              <dt className="font-semibold">{term}</dt>
              <dd className="text-slate">{rule}</dd>
            </div>
          ))}
        </dl>
      </Block>
    </Section>
  )
}
