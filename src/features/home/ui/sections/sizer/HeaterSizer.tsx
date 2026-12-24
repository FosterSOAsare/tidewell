import { lazy, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { CountUp } from '@/shared/motion/CountUp'
import { EASE_ENTER } from '@/shared/motion/ease'
import { FadeUp } from '@/shared/motion/FadeUp'
import { playDrip } from '@/shared/lib/sounds'
import { SceneSlot } from '@/shared/three/SceneSlot'
import { sizeHeater } from '../../../lib/sizeHeater'
import { SectionIntro } from '../../SectionIntro'
import { SizerChoice } from './SizerChoice'

const Stage = lazy(() => import('@/shared/three/Stage'))
const WaterTank = lazy(() => import('@/shared/three/models/WaterTank'))

/**
 * A small sizing toy: say who lives in the house and how they bathe, and a cutaway tank
 * fills to the size that would suit, with the starting price beside it.
 */
export function HeaterSizer() {
  const [people, setPeople] = useState(3)
  const [bathrooms, setBathrooms] = useState(2)
  const [tub, setTub] = useState(false)
  const result = sizeHeater({ people, bathrooms, tub })

  return (
    <section id="sizer" aria-labelledby="sizer-title" className="border-y border-stone bg-linen">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 py-28 sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-36">
        <div className="lg:col-span-5">
          <SectionIntro id="sizer-title" num="07" label="Water heaters" title="What size do you need?" emphasis={['size']}>
            Tell us who’s at home. We’ll fill the tank to suit.
          </SectionIntro>

          <FadeUp delay={0.2} className="mt-12 grid gap-8">
            <SizerChoice label="People at home" name="people" options={[1, 2, 3, 4, 5, 6]} value={people} onChange={setPeople} suffix={(v) => (v === 1 ? ' person' : ' people')} />
            <SizerChoice label="Bathrooms" name="bathrooms" options={[1, 2, 3, 4]} value={bathrooms} onChange={setBathrooms} suffix={(v) => (v === 1 ? ' bathroom' : ' bathrooms')} />
            <label className="flex cursor-pointer items-center justify-between gap-6 border-t border-stone pt-6">
              <span>
                <span className="block font-mono text-[0.68rem] tracking-[0.14em] text-slate uppercase">Soaking tub</span>
                <span className="mt-1 block text-[0.92rem] text-graphite">A deep bath that takes a full tank</span>
              </span>
              <input type="checkbox" checked={tub} onChange={(e) => {
                  playDrip({ pitch: e.target.checked ? 0.15 : 0.85, volume: 0.05 })
                  setTub(e.target.checked)
                }} className="peer sr-only" />
              <span
                aria-hidden
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brass ${
                  tub ? 'bg-deep-tide' : 'bg-stone'
                }`}
              >
                <motion.span
                  className="absolute top-1 left-1 size-5 rounded-full bg-paper shadow"
                  initial={false}
                  animate={{ x: tub ? 20 : 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                />
              </span>
            </label>
          </FadeUp>
        </div>

        <FadeUp delay={0.15} distance={40} className="lg:col-span-6 lg:col-start-7">
          <div className="grid items-center gap-6 rounded-sm border border-stone bg-paper p-4 sm:grid-cols-[1fr_auto] sm:p-8">
            <SceneSlot className="h-72 w-full sm:h-96">
              {(frames) => (
                <Stage frames={frames} distance={7.5}>
                  <WaterTank level={result.level} />
                </Stage>
              )}
            </SceneSlot>

            <div aria-live="polite" className="sm:w-56">
              <p className="font-mono text-[0.68rem] tracking-[0.14em] text-slate uppercase">Suggested</p>
              <p className="mt-3 flex items-baseline gap-2 font-display font-light tracking-[-0.04em] text-deep-tide">
                <span className="text-[clamp(4rem,7vw,5.5rem)] leading-none tabular-nums">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={result.gallons}
                      className="inline-block"
                      initial={{ y: '60%', opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: '-60%', opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE_ENTER }}
                    >
                      {result.gallons}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="text-2xl">gal</span>
              </p>
              <p className="mt-2 text-[0.92rem] text-graphite">Tank water heater, installed</p>
              <p className="mt-5 border-t border-stone pt-4 font-mono text-[0.85rem] text-deep-tide">
                <span className="mr-2 text-[0.66rem] tracking-[0.12em] text-fog uppercase">from</span>
                <CountUp text={result.tankPrice} />
              </p>

              <AnimatePresence initial={false}>
                {result.tankless && (
                  <motion.p
                    className="overflow-hidden text-[0.85rem] leading-relaxed text-slate"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE_ENTER }}
                  >
                    <span className="block pt-3">
                      A tankless unit suits a household like yours too, from <span className="font-mono text-deep-tide">{result.tanklessPrice}</span>.
                    </span>
                  </motion.p>
                )}
              </AnimatePresence>

              <Link
                to={{ pathname: '/', search: `?service=${encodeURIComponent('Water heaters')}`, hash: 'book' }}
                className="group mt-6 inline-flex items-center gap-2 text-[0.92rem] text-ink no-underline"
              >
                <span className="underline decoration-brass/50 underline-offset-[6px] group-hover:decoration-brass">Ask about fitting one</span>
                <span aria-hidden className="text-brass transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
          <p className="mt-3 font-mono text-[0.66rem] tracking-wide text-fog">A rule of thumb for the drawing; the survey decides the size.</p>
        </FadeUp>
      </div>
    </section>
  )
}
