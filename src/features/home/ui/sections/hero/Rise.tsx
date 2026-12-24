import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { EASE_ENTER } from './motion'

/** Fades and lifts its children into place once `show` is true. */
export function Rise({ show, delay = 0, className, children }: { show: boolean; delay?: number; className?: string; children: ReactNode }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 1.2, ease: EASE_ENTER, delay }}
    >
      {children}
    </motion.div>
  )
}
