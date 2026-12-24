import { motion } from 'motion/react'
import { EASE_ENTER } from '@/shared/motion/ease'

/** Two layers of waves along the top edge of the flood, sliding against each other. */
const CREST = (() => {
  let d = 'M0 40'
  for (let x = 0; x < 2400; x += 200) d += ' q50 -26 100 0 t100 0'
  return `${d} V80 H0 Z`
})()

/**
 * The flood: once the drop is full, water rises from the bottom of the screen with a wavy crest
 * until it covers everything, in the hero's own colour, so the loader can fade into the hero unseen.
 */
export function LoaderFlood({ rising, onRisen }: { rising: boolean; onRisen: () => void }) {
  return (
    <motion.div
      aria-hidden
      className="night-surface absolute inset-0 bg-deep-tide"
      initial={{ y: '112%' }}
      animate={rising ? { y: '0%' } : undefined}
      transition={{ duration: 1.05, ease: EASE_ENTER }}
      onAnimationComplete={() => rising && onRisen()}
    >
      <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="absolute inset-x-0 bottom-full h-16 w-full text-deep-tide">
        <g transform="translate(0 -14)">
          <path d={CREST} className="loader-crest fill-current opacity-40" />
        </g>
        <path d={CREST} className="loader-crest loader-crest--slow fill-current" />
      </svg>
    </motion.div>
  )
}
