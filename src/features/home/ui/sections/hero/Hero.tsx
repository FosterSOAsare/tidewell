import { useRef } from 'react'
import { MotionConfig, motion, useScroll, useTransform } from 'motion/react'
import { usePageLoaded } from '@/features/loader/lib/usePageLoaded'
import { IMAGES } from '../../../data/images'
import { usePointerSpring } from '../../../lib/usePointerSpring'
import { HeroDetails } from './HeroDetails'
import { HeroDrop } from './HeroDrop'
import { HeroFacts } from './HeroFacts'
import { HeroIntro } from './HeroIntro'
import { SplitReveal } from './SplitReveal'
import './hero.css'

const WORDS = 'block font-display text-[clamp(4rem,8.2vw,8.75rem)] leading-[0.84] font-light tracking-[-0.045em]'

/**
 * Full-screen opening. When the loader leaves, the drop-shaped photograph grows from where its
 * drop landed, a brass outline draws around it, and the tagline rises letter by letter. Pointer and scroll then add depth: layers drift apart as you move or scroll away.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const show = usePageLoaded()
  const pointer = usePointerSpring(ref)

  // Scroll: the drop shrinks and sinks; the words part and fade.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const dropScale = useTransform(scrollYProgress, [0, 1], [1, 0.84])
  const dropLift = useTransform(scrollYProgress, [0, 1], [0, 140])
  const wordsFade = useTransform(scrollYProgress, [0, 0.55], [1, 0])
  const leftX = useTransform(() => scrollYProgress.get() * -220 + pointer.x.get() * 14)
  const rightX = useTransform(() => scrollYProgress.get() * 220 + pointer.x.get() * 14)
  const wordsY = useTransform(() => pointer.y.get() * 10)

  // Pointer: the photograph drifts against the words.
  const photoX = useTransform(() => pointer.x.get() * -16)
  const photoY = useTransform(() => pointer.y.get() * -12)

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={ref}
        aria-labelledby="hero-title"
        className="tone-fixed night-surface relative isolate -mt-20 flex min-h-[max(100svh,46rem)] flex-col overflow-hidden bg-deep-tide pt-20 text-bone"
      >
        <h1 id="hero-title" className="sr-only">
          Water, well kept. Tidewell, master plumbers.
        </h1>

        {/* Rings on still water, centred on the drop */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[110rem] -translate-x-1/2 -translate-y-1/2 animate-ripple ripples opacity-60"
        />

        {/* Column rules */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-full max-w-7xl -translate-x-1/2 border-x border-bone/[0.07]"
        />

        <div className="relative mx-auto grid w-full max-w-7xl flex-1 content-center gap-y-8 px-4 pt-6 pb-12 sm:px-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:grid-rows-2 lg:content-stretch lg:gap-y-0 lg:py-10">
          <HeroDetails show={show} className="order-1 lg:order-none lg:col-start-3 lg:row-start-1 lg:self-start lg:justify-self-end" />

          {/* "Water," — left of the drop, overlapping its edge */}
          <motion.div
            style={{ x: leftX, y: wordsY, opacity: wordsFade }}
            className="relative z-10 order-2 lg:order-none lg:col-start-1 lg:row-start-1 lg:-mr-[0.32em] lg:self-end lg:justify-self-end"
          >
            <SplitReveal text="Water," show={show} delay={0.3} className={`${WORDS} text-bone`} />
          </motion.div>

          {/* "well kept." — right of the drop, lower */}
          <motion.div
            style={{ x: rightX, y: wordsY, opacity: wordsFade }}
            className="relative z-10 order-3 -mt-4 lg:order-none lg:col-start-3 lg:row-start-2 lg:mt-3 lg:-ml-[0.3em] lg:self-start"
          >
            <span className={`${WORDS} text-brass-light italic`}>
              <SplitReveal text="well" show={show} delay={0.55} className="lg:block" />{' '}
              <SplitReveal text="kept." show={show} delay={0.75} className="lg:block lg:pl-[0.6em]" />
            </span>
          </motion.div>

          <HeroDrop
            photo={IMAGES.wallTap}
            caption="Pl. 01 · One tap, one pipe, plumb"
            show={show}
            scale={dropScale}
            lift={dropLift}
            photoX={photoX}
            photoY={photoY}
            className="order-4 justify-self-center lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
          />

          <HeroIntro show={show} className="order-5 lg:order-none lg:col-start-1 lg:row-start-2 lg:pt-16 lg:pr-14" />
        </div>

        <HeroFacts show={show} />
      </section>
    </MotionConfig>
  )
}
