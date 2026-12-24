import { AnimatePresence, motion } from 'motion/react'
import { EASE_ENTER } from '@/shared/motion/ease'
import type { Finish } from '../../../data/fixtures'

/** The chosen finish, written out: number, name, character and how to look after it. */
export function FinishDetails({ finish, index, count }: { finish: Finish; index: number; count: number }) {
  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <div aria-live="polite" className="relative min-h-[13rem]">
      <p className="font-mono text-[0.7rem] tracking-[0.14em] text-fog uppercase">
        Finish <span className="text-brass-light">{pad(index + 1)}</span> / {pad(count)}
      </p>
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={finish.name}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: EASE_ENTER }}
        >
          <h3 className="mt-6 font-display text-[2.1rem] leading-[1.02] font-light tracking-[-0.025em] text-bone">{finish.name}</h3>
          <p className="mt-2 text-bone/60">{finish.note}</p>
          <div className="mt-8 border-t border-bone/15 pt-5">
            <p className="font-mono text-[0.66rem] tracking-[0.14em] text-fog uppercase">Care</p>
            <p className="mt-2 max-w-xs text-[0.92rem] leading-relaxed text-bone/75">{finish.care}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
