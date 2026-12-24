import { Lockup } from '@/shared/ui/Lockup'
import { Mark } from '@/shared/ui/Mark'
import { MISUSE } from '../../data/logo'
import { Block } from '../Block'
import { Section } from '../Section'

export function Logo() {
  return (
    <Section
      id="logo"
      title="Logo"
      lede="A single-line droplet holding a tide line, set beside a soft serif wordmark. Drawn at the same hairline weight as our technical drawings, so the mark and the work feel made by the same hand."
    >
      <div data-reveal className="drafting mt-16 grid place-items-center rounded-lg bg-linen px-6 py-32 text-deep-tide">
        <Lockup scale={1.9} />
      </div>

      <Block title="Variations" note="Use the full lockup wherever space allows. The mark alone is for small, square or repeated placements.">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { cls: 'bg-deep-tide text-bone', caption: 'Reversed · Deep Tide', node: <Lockup scale={1.05} markClass="text-brass-light" /> },
            { cls: 'bg-ink text-bone', caption: 'Wordmark · Ink', node: <Lockup scale={1.05} descriptor={false} markClass="text-brass-light" /> },
            { cls: 'finish-brass text-ink', caption: 'Mark · Brass finish', node: <Mark size={64} /> },
            { cls: 'bg-linen text-deep-tide', caption: 'Mark · Linen', node: <Mark size={64} /> },
          ].map((tile) => (
            <div key={tile.caption} className={`relative grid aspect-[16/10] place-items-center rounded-md ${tile.cls}`}>
              {tile.node}
              <span className="absolute bottom-3 left-4 font-mono text-[0.7rem] opacity-60">{tile.caption}</span>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Clear space" note="Keep a margin equal to the height of the droplet, x, on every side. Nothing enters it.">
        <div className="hatch relative inline-block bg-linen p-[57px] text-deep-tide outline-1 outline-brass outline-dashed">
          {['top-4 left-1/2', 'bottom-4 left-1/2', 'left-6 top-1/2 -translate-y-1/2', 'right-6 top-1/2 -translate-y-1/2'].map((pos) => (
            <span key={pos} className={`absolute font-display text-lg text-brass italic ${pos}`}>
              x
            </span>
          ))}
          <span className="relative block bg-linen outline-1 outline-brass/50">
            <Lockup scale={1.3} />
          </span>
        </div>
      </Block>

      <Block title="Minimum size" note="Below these sizes, detail is lost. On screen, measured by width.">
        <div className="flex flex-wrap items-end gap-20 text-deep-tide">
          <div className="grid justify-items-start gap-4">
            <Lockup scale={0.62} />
            <span className="font-mono text-xs text-slate">Lockup · 120 px</span>
          </div>
          <div className="grid justify-items-start gap-4">
            <Mark size={24} className="text-brass" />
            <span className="font-mono text-xs text-slate">Mark · 24 px</span>
          </div>
        </div>
      </Block>

      <Block title="Misuse" note="The logo is never altered. When in doubt, use the primary lockup on Bone.">
        <div className="grid gap-4 sm:grid-cols-2">
          {MISUSE.map((m) => (
            <figure key={m.label} className="grid gap-3">
              <div className="grid aspect-video place-items-center overflow-hidden rounded-md bg-linen text-deep-tide">
                <span className="inline-block" style={m.style}>
                  <Lockup scale={0.8} descriptor={false} markClass={m.label.includes('recolor') ? '' : 'text-brass'} />
                </span>
              </div>
              <figcaption className="flex items-center gap-2 text-sm text-slate">
                <span className="grid size-5 place-items-center rounded-full bg-signal text-sm leading-none text-bone" aria-hidden>
                  ×
                </span>
                {m.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </Block>
    </Section>
  )
}
