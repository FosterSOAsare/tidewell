import { lazy, useRef } from 'react'
import { useScroll } from 'motion/react'
import { FadeUp } from '@/shared/motion/FadeUp'
import { SceneSlot } from '@/shared/three/SceneSlot'
import { DIAGNOSTIC, PRICE_PROMISES, PRICES } from '../../../data/pricing'
import { SectionIntro } from '../../SectionIntro'
import { PriceFeature } from './PriceFeature'
import { PriceRow } from './PriceRow'

const Stage = lazy(() => import('@/shared/three/Stage'))
const Handwheel = lazy(() => import('@/shared/three/models/Handwheel'))

/**
 * Published prices: the diagnostic visit on a dark card, the common jobs as a price list
 * with dotted leaders. A valve handwheel turns as you read down.
 */
export function Pricing() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  return (
    <section ref={ref} id="pricing" aria-labelledby="pricing-title" className="mx-auto max-w-7xl px-4 py-28 sm:px-10 lg:py-36">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-7">
          <SectionIntro id="pricing-title" num="06" label="Pricing" title="Prices, published" emphasis={['published']}>
            Most plumbers won’t put a number on their website. We think you should know roughly what you’re spending before you
            pick up the phone.
          </SectionIntro>
        </div>
        <SceneSlot className="hidden aspect-square w-full max-w-[15rem] justify-self-end lg:col-span-3 lg:col-start-10 lg:block">
          {(frames) => (
            <Stage frames={frames} distance={6.5}>
              <Handwheel progress={scrollYProgress} />
            </Stage>
          )}
        </SceneSlot>
      </div>

      <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-12">
        <FadeUp distance={40} className="lg:col-span-5">
          <PriceFeature price={DIAGNOSTIC} promises={PRICE_PROMISES} />
        </FadeUp>

        <div className="lg:col-span-7">
          <p className="flex justify-between border-b border-ink pb-3 font-mono text-[0.68rem] tracking-[0.14em] text-slate uppercase">
            <span>Common work</span>
            <span>Price</span>
          </p>
          <ul>
            {PRICES.map((p, i) => (
              <PriceRow key={p.code} price={p} index={i} />
            ))}
          </ul>
          <FadeUp as="p" className="mt-8 max-w-xl text-[0.88rem] leading-relaxed text-slate">
            Sales tax is added where it applies. Your written quote is fixed: if we find something unexpected, we stop and price it
            with you before going on.
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
