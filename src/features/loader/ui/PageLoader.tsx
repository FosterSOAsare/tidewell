import { useEffect, useState } from 'react'
import { AnimatePresence, animate, useMotionValue } from 'motion/react'
import { useColorMode } from '@/shared/lib/useColorMode'
import { markLoaderPlayed, markPageLoaded, shouldPlayLoader } from '../lib/loaded'
import { LoaderCount } from './LoaderCount'
import { LoaderDrop } from './LoaderDrop'
import { LoaderFlood } from './LoaderFlood'
import { LoaderSoundHint } from './LoaderSoundHint'
import { useLoaderSound } from './useLoaderSound'
import './page-loader.css'

/** Minimum time filling, so the drop is seen to fill. */
const MIN_MS = 1900
/** Never hold the page longer than this, however slow the network. */
const MAX_MS = 4200

type Phase = 'filling' | 'flooding' | 'leaving' | 'done'

/**
 * Full-screen loader. The brand drop draws itself and fills with water while the hero photograph
 * loads, a counter running to 100 in the corner. Then the water floods the screen in the hero's own
 * colour, and the loader fades into the hero. Plays once per page load; skipped for reduced motion.
 * When it starts to leave it marks the page loaded, which begins the hero's entrance. Drops and a
 * rush of water play along. Browsers block sound on every load until a click, so while it is blocked
 * a "Tap for sound" hint shows under the drop; nothing waits for it.
 */
export function PageLoader({ preload }: { preload?: string }) {
  const [phase, setPhase] = useState<Phase>(() => (shouldPlayLoader() ? 'filling' : 'done'))
  const [mode] = useColorMode()
  const progress = useMotionValue(0)
  const { locked } = useLoaderSound(phase, progress)

  useEffect(() => {
    if (phase === 'done') {
      markPageLoaded()
      return
    }

    if (phase === 'leaving') {
      markPageLoaded()
      document.documentElement.style.overflow = ''
      const t = window.setTimeout(() => setPhase('done'), 650)
      return () => window.clearTimeout(t)
    }

    if (phase !== 'filling') return

    // Filling: hold scroll; ease towards 90% while waiting, then top up to 100% once ready.
    markLoaderPlayed()
    document.documentElement.style.overflow = 'hidden'
    let cancelled = false
    const slow = animate(progress, 0.9, { duration: MIN_MS / 1000, ease: [0.3, 0.1, 0.3, 1] })
    const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms))
    const photo = preload ? Object.assign(new Image(), { src: preload }).decode().catch(() => {}) : Promise.resolve()

    Promise.race([Promise.all([wait(MIN_MS), photo]), wait(MAX_MS)]).then(() => {
      if (cancelled) return
      slow.stop()
      animate(progress, 1, { duration: 0.45, ease: [0.2, 0, 0, 1] }).then(() => {
        if (!cancelled) setPhase('flooding')
      })
    })

    return () => {
      cancelled = true
      slow.stop()
      document.documentElement.style.overflow = ''
    }
  }, [phase, preload, progress])

  if (phase === 'done') return null


  const night = mode === 'dark'

  return (
    <div
      role="status"
      aria-label="Loading"
      data-leaving={phase === 'leaving' ? '' : undefined}
      className={`tone-fixed loader fixed inset-0 z-[100] overflow-hidden ${locked ? 'cursor-pointer' : ''} ${night ? 'bg-ink text-seaglass' : 'bg-bone text-deep-tide'}`}
    >
      {/* Corner labels and the counter */}
      <div aria-hidden className="absolute inset-0">
        <p
          className="loader-fade absolute top-6 left-4 font-display text-[1.6rem] leading-none font-light tracking-[-0.02em] sm:top-10 sm:left-10"
          style={{ animationDelay: '0.5s' }}
        >
          Tidewell
        </p>
        <p
          className="loader-fade absolute top-7 right-4 font-mono text-[0.64rem] tracking-[0.16em] uppercase opacity-60 sm:top-11 sm:right-10"
          style={{ animationDelay: '0.6s' }}
        >
          Master plumbers · Est. 2009
        </p>
        <p
          className="loader-fade absolute bottom-6 left-4 font-display text-lg text-brass italic sm:bottom-10 sm:left-10"
          style={{ animationDelay: '0.7s' }}
        >
          Water, well kept.
        </p>
        <div className="loader-fade absolute right-4 bottom-4 sm:right-10 sm:bottom-6" style={{ animationDelay: '0.4s' }}>
          <LoaderCount progress={progress} className="text-[clamp(4.5rem,13vw,10rem)]" />
        </div>
      </div>

      {/* The drop, centred */}
      <div className="absolute inset-0 grid place-items-center">
        <LoaderDrop progress={progress} className="w-[min(9.5rem,32vw)] overflow-visible" />
      </div>

      <AnimatePresence>{locked && phase === 'filling' && <LoaderSoundHint />}</AnimatePresence>

      <LoaderFlood rising={phase === 'flooding'} onRisen={() => setPhase('leaving')} />
    </div>
  )
}
