import { Suspense, lazy, useEffect, useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { COMPANY } from '@/shared/config/company'
import { EASE_ENTER, VIEWPORT } from '@/shared/motion/ease'
import { FadeUp } from '@/shared/motion/FadeUp'
import { useColorMode } from '@/shared/lib/useColorMode'
import { WordsReveal } from '@/shared/motion/WordsReveal'
import { usePointerSpring } from '../../lib/usePointerSpring'
import type { WaterPalette } from '../water/WaterSurface'

const WaterCanvas = lazy(() => import('../water/WaterCanvas'))

/** A Deep Tide pool: rings in soft relief, Seaglass sheen, small brass glints. */
const DARK_WATER: WaterPalette = { base: '#12343b', sheen: '#8fb3ae', glint: '#d9c29a', shade: [0.86, 0.16] }
/** Dark mode: the same pool, deeper, matching the night surface. */
const NIGHT_WATER: WaterPalette = { base: '#0b1417', sheen: '#8fb3ae', glint: '#d9c29a', shade: [0.88, 0.14] }

/** The emergency line: dark water that's struck as you arrive, and one very large phone number. */
export function Emergency() {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const [mode] = useColorMode()
  const inView = useInView(ref)
  const arrived = useInView(ref, { once: true, amount: 0.4 })
  const pointer = usePointerSpring(ref)

  const impactAt = useRef<number | null>(null)
  useEffect(() => {
    if (arrived && impactAt.current === null) impactAt.current = performance.now() / 1000
  }, [arrived])

  return (
    <section ref={ref} aria-labelledby="emergency-title" className="tone-fixed night-surface relative isolate overflow-hidden bg-deep-tide text-bone">
      {reduceMotion ? (
        <div aria-hidden className="absolute -top-1/4 -right-1/4 -z-10 size-[60rem] ripples opacity-70" />
      ) : (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1.4 }}
        >
          <Suspense fallback={null}>
            <WaterCanvas key={mode} palette={mode === 'dark' ? NIGHT_WATER : DARK_WATER} pointer={pointer} impactAt={impactAt} active={inView} />
          </Suspense>
        </motion.div>
      )}

      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 py-28 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:py-36">
        <div className="lg:col-span-7">
          <FadeUp as="p" distance={10} className="flex items-center gap-3 eyebrow text-seaglass">
            <span aria-hidden className="size-2 animate-pulse-signal rounded-full bg-signal" />
            Emergency line, open now
          </FadeUp>
          <h2
            id="emergency-title"
            className="mt-8 font-display text-[clamp(2.6rem,5.2vw,4.6rem)] leading-[0.98] font-light tracking-[-0.035em]"
          >
            <WordsReveal text="Water where it shouldn’t be?" emphasis={['shouldn’t', 'be?']} emphasisClass="text-brass-light italic" delay={0.1} />
          </h2>
          <FadeUp as="p" delay={0.4} className="mt-8 max-w-lg text-lg leading-relaxed text-bone/70">
            Turn off the main stop valve if you can. It’s usually under the kitchen sink, or where the water line enters the
            house. Then call. A plumber answers, day or night, not a call centre.
          </FadeUp>
        </div>

        <div className="self-end lg:col-span-5">
          <a href={COMPANY.phoneHref} className="group block text-bone no-underline">
            <motion.span
              aria-hidden
              className="block h-px origin-left bg-bone/20"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT}
              transition={{ duration: 1.4, ease: EASE_ENTER, delay: 0.3 }}
            />
            <span className="mt-8 block font-mono text-[0.72rem] tracking-[0.14em] text-fog uppercase">Call, any hour</span>
            <span className="mt-4 block overflow-hidden py-1 font-display text-[clamp(2.4rem,4.6vw,3.9rem)] leading-none font-light tracking-[-0.02em] whitespace-nowrap">
              <motion.span
                className="block transition-colors duration-300 group-hover:text-brass-light"
                initial={{ y: '110%' }}
                whileInView={{ y: '0%' }}
                viewport={VIEWPORT}
                transition={{ duration: 1.2, ease: EASE_ENTER, delay: 0.5 }}
              >
                {COMPANY.phone}
              </motion.span>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
