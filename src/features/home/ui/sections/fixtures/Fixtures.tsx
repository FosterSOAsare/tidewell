import { useRef } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { FadeUp } from '@/shared/motion/FadeUp'
import { FINISHES } from '../../../data/fixtures'
import { SectionIntro } from '../../SectionIntro'
import { FinishCard } from './FinishCard'
import { FinishPhoto } from './FinishPhoto'
import { FinishSwatch } from './FinishSwatch'
import { useAutoCycle } from './useAutoCycle'

/**
 * Fixtures: a finished bathroom, re-lit in whichever metal is chosen, with a card for that finish
 * and its lever handle floating over the photograph. Until the visitor picks one, the finishes take turns.
 */
export function Fixtures() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.35 })
  const reduceMotion = useReducedMotion()
  const { index, choose } = useAutoCycle(FINISHES.length, inView && !reduceMotion)
  const finish = FINISHES[index]

  return (
    <section ref={ref} id="fixtures" aria-labelledby="fixtures-title" className="tone-fixed relative isolate overflow-hidden bg-ink text-bone">
      <div className="mx-auto max-w-7xl px-4 py-28 sm:px-10 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <SectionIntro id="fixtures-title" tone="dark" num="02" label="Fixtures" title="Fitted the way the maker drew it" emphasis={['maker']} />
          </div>
          <FadeUp delay={0.2} as="p" className="max-w-md leading-relaxed text-bone/70 lg:col-span-5">
            Bring the taps you’ve spent months choosing, or ask us to source them. We read the installation spec before we arrive,
            set every fixture plumb and level, and never cut a corner the manufacturer didn’t.
          </FadeUp>
        </div>

        <div className="mt-16">
          <FinishPhoto finish={finish}>
            <FinishCard finish={finish} index={index} count={FINISHES.length} />
          </FinishPhoto>
        </div>

        <FadeUp delay={0.1} className="mt-10 border-t border-bone/15">
          <div role="group" aria-label="Choose a finish" className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-6">
            {FINISHES.map((f, i) => (
              <FinishSwatch key={f.name} finish={f} selected={i === index} onChoose={() => choose(i)} />
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
