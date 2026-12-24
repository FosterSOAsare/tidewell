import { motion } from 'motion/react'
import { EASE_ENTER } from './motion'

/**
 * Letters rise one by one out of a mask, tipping upright as they arrive.
 * Purely visual: the hero's real heading is a screen-reader-only <h1>.
 */
export function SplitReveal({ text, show, delay = 0, className = '' }: { text: string; show: boolean; delay?: number; className?: string }) {
  return (
    <span aria-hidden className={className}>
      {[...text].map((char, i) =>
        char === ' ' ? (
          ' '
        ) : (
          // Padding gives tall letters, descenders and italic overhangs room inside the mask.
          <span key={i} className="-my-[0.14em] -mr-[0.08em] inline-block overflow-hidden py-[0.14em] pr-[0.08em] align-bottom">
            <motion.span
              className="inline-block origin-bottom-left"
              initial={{ y: '115%', rotate: 7 }}
              animate={show ? { y: '0%', rotate: 0 } : undefined}
              transition={{ duration: 1.25, ease: EASE_ENTER, delay: delay + i * 0.05 }}
            >
              {char}
            </motion.span>
          </span>
        ),
      )}
    </span>
  )
}
