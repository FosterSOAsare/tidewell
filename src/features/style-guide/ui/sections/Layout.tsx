import { useState, type CSSProperties } from 'react'
import { Play } from 'lucide-react'
import { ELEVATION, MOTION, RADII, SPACING } from '../../data/tokens'
import { copy } from '../../lib/copy'
import { Block } from '../Block'
import { Section } from '../Section'

export function Layout() {
  const [run, setRun] = useState(0)

  return (
    <Section
      id="layout"
      title="Layout & motion"
      lede="Generous space is our most visible luxury. Everything sits on Tailwind’s 4 px unit and a 12-column grid. Motion feels like water settling: it arrives gently, leaves quickly, and never bounces."
    >
      <Block title="Spacing" note="A 4 px base, which is Tailwind’s own unit. These are the steps we use; prefer the larger ones between sections.">
        <div className="grid">
          {SPACING.map((s) => (
            <button
              key={s.step}
              type="button"
              onClick={() => copy(`p-${s.step}`)}
              className="grid grid-cols-[5rem_minmax(0,1fr)_3.5rem] items-center gap-4 rounded-sm px-3 py-2 text-left transition hover:bg-linen"
            >
              <span className="font-mono text-xs">p-{s.step}</span>
              <span className="h-2.5 max-w-full rounded-[2px] bg-brass" style={{ width: s.px }} />
              <span className="text-right font-mono text-xs text-slate">{s.px}px</span>
            </button>
          ))}
        </div>
      </Block>

      <Block title="Grid" note="12 columns, 24 px gutters (gap-6), 1152 px maximum width (max-w-6xl). Text stops at about 68 characters.">
        <div className="relative rounded-md bg-linen p-4" aria-hidden>
          <div className="absolute inset-4 grid grid-cols-12 gap-3">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className="bg-brass/15" />
            ))}
          </div>
          <div className="relative grid grid-cols-12 gap-3 font-mono text-[0.7rem] text-bone">
            <div className="col-span-7 flex h-20 items-end rounded-sm bg-deep-tide p-3">col-span-7</div>
            <div className="col-span-5 flex h-20 items-end rounded-sm bg-deep-tide p-3">col-span-5</div>
            {[0, 1, 2].map((i) => (
              <div key={i} className="col-span-4 flex h-20 items-end rounded-sm bg-tide p-3">
                col-span-4
              </div>
            ))}
          </div>
        </div>
      </Block>

      <Block title="Radius" note="Soft but never bubbly. Buttons are pills; containers stay modest.">
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-5">
          {RADII.map((r) => (
            <button key={r.cls} type="button" onClick={() => copy(r.cls)} className="grid content-start gap-1 text-left">
              <span className={`mb-3 aspect-square w-full border-[1.5px] border-deep-tide bg-linen ${r.cls}`} />
              <span className="font-mono text-[0.72rem]">{r.cls}</span>
              <span className="font-mono text-[0.72rem] text-slate">{r.value}</span>
              <span className="mt-1 text-[0.78rem] leading-snug text-slate">{r.use}</span>
            </button>
          ))}
        </div>
      </Block>

      <Block title="Elevation" note="Most things sit flat on the page. Shadows are soft, warm-toned and rare.">
        <div className="grid grid-cols-2 gap-5 rounded-lg bg-linen p-6 lg:grid-cols-4">
          {ELEVATION.map((e) => (
            <button key={e.cls} type="button" onClick={() => copy(e.cls)} className={`grid min-h-36 content-between gap-5 rounded-md bg-paper p-4 text-left ${e.cls}`}>
              <span className="font-mono text-xs">{e.cls}</span>
              <span className="text-[0.8rem] leading-snug text-slate">{e.use}</span>
            </button>
          ))}
        </div>
      </Block>

      <Block title="Motion" note="Shown at 3× duration so the curves are easy to compare. Always honour reduced-motion settings.">
        <div className="grid gap-5">
          <button
            type="button"
            onClick={() => setRun((r) => r + 1)}
            className="inline-flex h-10 items-center gap-2 justify-self-start rounded-full border border-ink px-5 text-sm font-medium transition duration-200 ease-standard hover:bg-ink hover:text-bone"
          >
            <Play size={15} aria-hidden /> Play
          </button>
          {MOTION.map((m) => (
            <div key={m.cls} className="grid items-center gap-3 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-5">
              <div className="grid gap-0.5">
                <span className="font-mono text-xs">
                  {m.cls} · {m.ms}ms
                </span>
                <span className="text-[0.8rem] text-slate">{m.use}</span>
              </div>
              <div className="relative h-12 rounded-full bg-linen">
                <span
                  key={run}
                  className="absolute top-1/2 left-2 size-8 -translate-y-1/2 rounded-full bg-deep-tide"
                  style={run ? ({ animation: `travel ${m.ms * 3}ms ${m.curve} forwards` } as CSSProperties) : undefined}
                />
              </div>
            </div>
          ))}
        </div>
      </Block>
    </Section>
  )
}
