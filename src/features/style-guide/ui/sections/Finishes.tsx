import { delay } from '@/shared/lib/delay'
import { FINISHES } from '../../data/tokens'
import { copy } from '../../lib/copy'
import { Block } from '../Block'
import { Section } from '../Section'

export function Finishes() {
  return (
    <Section
      id="finishes"
      title="Finishes"
      lede="Our brand lives on physical things: vans, uniforms, stationery, the plaque by the front door. Metal finishes are chosen like fixtures, and Unlacquered Brass is the house finish."
    >
      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FINISHES.map((f, i) => (
          <article key={f.code} data-reveal style={delay(i * 0.06)} className="group">
            <div className={`relative aspect-[4/5] overflow-hidden rounded-md shadow-rest transition duration-500 ease-enter group-hover:-translate-y-1 group-hover:shadow-raised ${f.utility}`}>
              {/* Light sweep on hover, like turning a sample in the hand */}
              <span className="absolute inset-0 -translate-x-full bg-[linear-gradient(105deg,transparent_35%,rgb(255_255_255/0.35)_50%,transparent_65%)] transition duration-1000 ease-enter group-hover:translate-x-full" />
              <span className="absolute top-4 left-4 rounded-sm bg-paper/90 px-2 py-1 font-mono text-[0.68rem] tracking-[0.1em] text-ink">
                {f.code}
              </span>
              {f.primary && (
                <span className="absolute top-4 right-4 rounded-sm bg-ink/85 px-2 py-1 eyebrow text-brass-light">House finish</span>
              )}
            </div>
            <h3 className="mt-4 font-display text-2xl tracking-[-0.015em] text-deep-tide">{f.name}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate">{f.use}</p>
            <button type="button" onClick={() => copy(f.utility)} className="mt-2 font-mono text-xs text-brass hover:underline">
              {f.utility}
            </button>
          </article>
        ))}
      </div>

      <Block title="In print" note="Metal never becomes flat yellow or grey ink.">
        <ul className="grid gap-px overflow-hidden rounded-md border border-stone bg-stone sm:grid-cols-3">
          {[
            ['Stationery', 'Brass as matte gold foil on Bone stock, 400 gsm cotton.'],
            ['Vehicles', 'Deep Tide body; mark and rules in brushed gold vinyl.'],
            ['Uniforms', 'Deep Tide twill; mark embroidered in metallic gold thread.'],
          ].map(([t, d]) => (
            <li key={t} className="bg-paper p-5">
              <strong className="block font-display text-lg font-normal">{t}</strong>
              <span className="mt-1 block text-sm text-slate">{d}</span>
            </li>
          ))}
        </ul>
      </Block>
    </Section>
  )
}
