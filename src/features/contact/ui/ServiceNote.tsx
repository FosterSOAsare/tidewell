import { useSearchParams } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { EASE_ENTER } from '@/shared/motion/ease'

/** When the visitor arrived from a service ("?service=Re-piping"), a short note naming it. */
export function ServiceNote() {
  const [params] = useSearchParams()
  const service = params.get('service')

  return (
    <AnimatePresence>
      {service && (
        <motion.p
          key={service}
          className="mt-8 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-sm border border-brass/40 bg-paper px-4 py-3 text-[0.92rem] text-graphite"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE_ENTER }}
        >
          <span className="font-mono text-[0.68rem] tracking-[0.14em] text-brass uppercase">About</span>
          <span className="font-display text-lg text-deep-tide">{service}</span>
          <span>Mention it when you call, and we’ll bring the right parts.</span>
        </motion.p>
      )}
    </AnimatePresence>
  )
}
