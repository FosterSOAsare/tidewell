import { FadeUp } from '@/shared/motion/FadeUp'
import { SectionIntro } from '../../SectionIntro'
import { WallSlider } from './WallSlider'

const LEGEND = [
  { label: 'Cold feed', swatch: 'h-[3px] bg-seaglass' },
  { label: 'Hot, lagged', swatch: 'h-[3px] bg-[#d2946a]' },
  { label: 'Waste', swatch: 'h-[5px] bg-fog/70' },
  { label: 'Isolation valve', swatch: 'size-2.5 rounded-full border-2 border-brass-light bg-ink' },
]

/** "Behind the wall": a before/after slider that X-rays a finished bathroom down to its pipework. */
export function BehindTheWall() {
  return (
    <section id="behind" aria-labelledby="behind-title" className="mx-auto max-w-7xl px-4 py-28 sm:px-10 lg:py-36">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-7">
          <SectionIntro id="behind-title" num="03" label="Behind the wall" title="What the wall is hiding" emphasis={['hiding']}>
            Drag across the bathroom to see the work nobody sees: square runs, a valve on every outlet, and waste laid to an even fall.
          </SectionIntro>
        </div>
        <FadeUp delay={0.3} className="lg:col-span-4 lg:col-start-9">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-stone pt-5 text-[0.85rem] text-slate">
            {LEGEND.map((l) => (
              <li key={l.label} className="flex items-center gap-3">
                <span aria-hidden className={`tone-fixed block w-6 shrink-0 rounded-full ${l.swatch}`} />
                {l.label}
              </li>
            ))}
          </ul>
        </FadeUp>
      </div>

      <FadeUp delay={0.15} distance={40} className="mt-14">
        <WallSlider />
        <p className="mt-3 flex justify-between gap-6 font-mono text-[0.68rem] tracking-wide text-slate">
          <span>Pl. 12 · Principal bathroom, first fix to finish</span>
          <span className="hidden text-fog sm:inline">Drag, or use the arrow keys</span>
        </p>
      </FadeUp>
    </section>
  )
}
