import { useEffect } from 'react'
import { motion } from 'motion/react'
import { COMPANY } from '@/shared/config/company'
import { EASE_ENTER } from '@/shared/motion/ease'
import { playAlert } from '@/shared/lib/sounds'
import { useUrgent } from '@/shared/lib/useUrgent'

const STEPS = [
  { title: 'Turn off the main stop valve', body: 'Usually under the kitchen sink, or where the supply enters the house. Clockwise to close.' },
  { title: 'Switch off the water heater', body: 'The gas to pilot setting, or the breaker if it’s electric.' },
  { title: 'Call us, any hour', body: 'A plumber answers. Tell us what you can see; we’ll talk you through the rest.' },
]

/**
 * Urgent mode: a signal-red sheet that drops from the top with what to do right now
 * and the phone number set huge. Closes on Escape, the backdrop, or the close button.
 */
export function UrgentSheet() {
  const [, setUrgent] = useUrgent()
  const close = () => setUrgent(false)

  useEffect(() => {
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setUrgent(false)
    window.addEventListener('keydown', onKey)
    return () => {
      playAlert(false)
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
    }
  }, [setUrgent])

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-0 z-50 bg-ink/55 backdrop-blur-[2px]"
        onClick={close}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      />
      <motion.div
        id="urgent-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="urgent-title"
        className="tone-fixed fixed inset-x-0 top-0 z-50 max-h-svh overflow-y-auto bg-signal text-bone shadow-2xl"
        initial={{ y: '-100%' }}
        animate={{ y: 0 }}
        exit={{ y: '-100%' }}
        transition={{ duration: 0.7, ease: EASE_ENTER }}
      >
        <div className="mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-10 lg:pt-10 lg:pb-16">
          <div className="flex items-center justify-between gap-6">
            <p className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.16em] uppercase">
              <span aria-hidden className="size-2 animate-pulse rounded-full bg-bone" />
              Urgent mode
            </p>
            <button
              type="button"
              onClick={close}
              autoFocus
              data-sound="custom"
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-bone/40 px-4 text-[0.85rem] transition-colors hover:bg-bone/10"
            >
              Close <span aria-hidden>×</span>
            </button>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <h2 id="urgent-title" className="font-display text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.98] font-light tracking-[-0.035em]">
                Water where it shouldn’t be?
              </h2>
              <a
                href={COMPANY.phoneHref}
                className="mt-8 inline-flex items-center gap-4 rounded-full bg-bone px-7 py-4 font-display text-[clamp(1.6rem,4vw,2.6rem)] leading-none font-light tracking-[-0.02em] text-signal no-underline transition-transform duration-300 hover:scale-[1.02] tabular-nums"
              >
                {COMPANY.phone}
                <span aria-hidden className="text-[0.7em]">→</span>
              </a>
            </div>
            <ol className="grid gap-5 lg:col-span-5">
              {STEPS.map((s, i) => (
                <motion.li
                  key={s.title}
                  className="grid grid-cols-[2.25rem_1fr] border-t border-bone/25 pt-4"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE_ENTER, delay: 0.3 + i * 0.08 }}
                >
                  <span className="font-mono text-[0.75rem]">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block font-display text-xl leading-tight">{s.title}</span>
                    <span className="mt-1 block text-[0.9rem] leading-relaxed text-bone/80">{s.body}</span>
                  </span>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </motion.div>
    </>
  )
}
