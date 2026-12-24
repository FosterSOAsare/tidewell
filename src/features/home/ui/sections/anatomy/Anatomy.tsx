import { lazy, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { EASE_ENTER } from '@/shared/motion/ease'
import { SceneSlot } from '@/shared/three/SceneSlot'
import { TAP_PARTS } from '../../../data/anatomy'
import { SectionIntro } from '../../SectionIntro'
import { AnatomyPart } from './AnatomyPart'

const Stage = lazy(() => import('@/shared/three/Stage'))
const ExplodedTap = lazy(() => import('@/shared/three/models/ExplodedTap'))

/**
 * "Anatomy of a tap": the section pins while you scroll; a basin mixer comes apart along its axis,
 * then each part takes the light in turn while the list beside it names what it does.
 */
export function Anatomy() {
  const track = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(-1)

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setActive(p < 0.3 ? -1 : Math.min(TAP_PARTS.length - 1, Math.floor(((p - 0.3) / 0.7) * TAP_PARTS.length)))
  })

  const current = active >= 0 ? TAP_PARTS[active] : null

  return (
    <section id="anatomy" aria-labelledby="anatomy-title" className="border-y border-stone bg-paper">
      <div ref={track} className="relative h-[320vh]">
        <div className="sticky top-0 flex h-svh items-center overflow-hidden pt-20">
          <div className="mx-auto grid w-full max-w-7xl gap-4 px-4 sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5">
              <SectionIntro id="anatomy-title" num="05" label="Anatomy" title="Inside a single-lever tap" emphasis={['single-lever']} />

              {/* Large screens: the full parts list */}
              <ol className="mt-10 hidden border-t border-stone lg:block">
                {TAP_PARTS.map((part, i) => (
                  <AnatomyPart key={part.name} index={i} name={part.name} note={part.note} active={i === active} />
                ))}
              </ol>
            </div>

            <div className="relative lg:col-span-7">
              <SceneSlot className="h-[42svh] w-full sm:h-[50svh] lg:h-[72svh]">
                {(frames) => (
                  <Stage frames={frames} distance={10} fov={30}>
                    <ExplodedTap progress={scrollYProgress} />
                  </Stage>
                )}
              </SceneSlot>
              <p className="absolute right-0 bottom-0 font-mono text-[0.66rem] tracking-[0.14em] text-fog uppercase">Fig. · Basin mixer, exploded</p>
            </div>

            {/* Small screens: just the part being shown */}
            <div className="min-h-[7.5rem] lg:hidden" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current?.name ?? 'intro'}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: EASE_ENTER }}
                  className="border-t border-stone pt-4"
                >
                  {current ? (
                    <>
                      <p className="flex items-baseline gap-3">
                        <span className="font-mono text-[0.7rem] text-brass">{String(active + 1).padStart(2, '0')}</span>
                        <span className="font-display text-xl text-deep-tide">{current.name}</span>
                      </p>
                      <p className="mt-2 text-[0.92rem] leading-relaxed text-slate">{current.note}</p>
                    </>
                  ) : (
                    <p className="text-[0.92rem] text-slate">Keep scrolling: the tap comes apart, one part at a time.</p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
