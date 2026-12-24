import { Droplets } from 'lucide-react'
import { delay } from '@/shared/lib/delay'
import { Faucet } from '@/shared/ui/drawings/Faucet'
import { GateValve } from '@/shared/ui/drawings/GateValve'
import { PTrap } from '@/shared/ui/drawings/PTrap'
import { ICONS } from '../../data/icons'
import { copy } from '../../lib/copy'
import { Block } from '../Block'
import { Section } from '../Section'

export function Drawing() {
  return (
    <Section
      id="drawing"
      title="Drawing & icons"
      lede="We don’t use stock photography of smiling technicians. We draw. Technical line drawings show what we actually work on, with the calm authority of a spec sheet."
    >
      <div data-reveal className="drafting mt-16 rounded-lg border border-stone bg-paper p-6 text-deep-tide md:p-10">
        <GateValve />
        <ol className="mt-6 grid gap-x-8 gap-y-2 border-t border-stone pt-5 font-mono text-xs text-slate sm:grid-cols-4">
          {['Handwheel', 'Gland nut', 'Valve body', 'Compression fitting'].map((part, i) => (
            <li key={part}>
              <span className="text-brass">{i + 1}</span> · {part}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {[Faucet, PTrap].map((Figure, i) => (
          <div key={i} data-reveal style={delay(0.08 * (i + 1))} className="drafting rounded-lg border border-stone bg-paper p-6 text-deep-tide">
            <Figure />
          </div>
        ))}
      </div>

      <Block title="Drawing rules" note="Every illustration follows the same drafting conventions.">
        <dl className="grid border-t border-stone text-sm">
          {[
            ['Outlines', '1.15 px, Deep Tide, round joins. No fills except water.'],
            ['Dimensions', '0.75 px, Brass, open arrowheads, dashed extension lines.'],
            ['Water', 'Seaglass at 38% opacity. Flow shown with a dashed line.'],
            ['Notes', 'JetBrains Mono, 8.5 px, uppercase, Slate.'],
            ['Callouts', 'Numbered Brass rings, keyed to a parts list.'],
          ].map(([t, d]) => (
            <div key={t} className="grid gap-1 border-b border-stone py-3 sm:grid-cols-[9rem_1fr]">
              <dt className="font-semibold">{t}</dt>
              <dd className="text-slate">{d}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block title="Icons" note="Lucide line icons at a 1.5 px stroke, to match the drawings. Never filled, never multicolored. Click to copy the name.">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(7rem,1fr))] gap-3">
          {ICONS.map(([name, Icon]) => (
            <button
              key={name}
              type="button"
              onClick={() => copy(name)}
              className="grid justify-items-center gap-3 rounded-md border border-stone px-2 pt-5 pb-4 text-deep-tide transition duration-300 ease-enter hover:-translate-y-0.5 hover:border-fog hover:bg-linen"
            >
              <Icon size={26} strokeWidth={1.5} aria-hidden />
              <span className="font-mono text-[0.68rem] text-slate">{name}</span>
            </button>
          ))}
        </div>
        <div className="mt-8 flex items-end gap-10 text-deep-tide">
          {[16, 20, 24].map((size) => (
            <div key={size} className="grid justify-items-center gap-3">
              <Droplets size={size} strokeWidth={1.5} aria-hidden />
              <span className="font-mono text-xs text-slate">{size}px</span>
            </div>
          ))}
        </div>
      </Block>
    </Section>
  )
}
