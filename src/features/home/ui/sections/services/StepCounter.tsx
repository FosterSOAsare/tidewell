import { AnimatePresence, motion } from 'motion/react'
import { EASE_ENTER } from '@/shared/motion/ease'

/** "02 / 06 · Re-piping": the open service's number rolls over as the next one opens. */
export function StepCounter({ step, count, name }: { step: number; count: number; name: string }) {
  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <div aria-hidden className="flex items-baseline gap-5">
      <span className="relative block h-[3.25rem] w-[3.4rem] overflow-hidden font-display text-[3rem] leading-none font-light text-deep-tide tabular-nums">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={step}
            className="absolute inset-0"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.6, ease: EASE_ENTER }}
          >
            {pad(step + 1)}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="font-mono text-[0.72rem] tracking-[0.14em] text-fog uppercase">
        / {pad(count)} <span className="ml-3 text-brass">{name}</span>
      </span>
    </div>
  )
}
