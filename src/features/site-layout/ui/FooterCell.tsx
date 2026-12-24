import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { EASE_ENTER, VIEWPORT } from '@/shared/motion/ease'

type Props = { label: string; index: number; className?: string; children: ReactNode }

/**
 * One cell of the footer's title block, like the boxes in the corner of a drawing:
 * a small mono label at the top and its contents below. Contents fade in, cell by cell.
 */
export function FooterCell({ label, index, className = '', children }: Props) {
  return (
    <div className={`flex flex-col bg-deep-tide p-4 sm:p-7 ${className}`}>
      <p className="font-mono text-[0.64rem] tracking-[0.16em] text-bone/45 uppercase">{label}</p>
      <motion.div
        className="mt-5 flex flex-1 flex-col"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.8, ease: EASE_ENTER, delay: 0.35 + index * 0.05 }}
      >
        {children}
      </motion.div>
    </div>
  )
}
