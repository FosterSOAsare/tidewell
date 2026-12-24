import { motion, useReducedMotion } from 'motion/react'
import { EASE_ENTER } from '@/shared/motion/ease'

const STROKE = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/**
 * The menu toggle's icon: a wall tap drawn in one line, like the mark. Left alone, it drips now and then. Opening the menu
 * turns it on (the lever lifts and drops fall from the spout); closing turns it off again.
 */
export function MenuTapIcon({ open }: { open: boolean }) {
  const reduceMotion = useReducedMotion()

  return (
    <svg viewBox="0 0 24 24" className="size-7" aria-hidden>
      {/* Wall plate and the spout's run, curving down */}
      <path d="M3 6.5v6" {...STROKE} />
      <path d="M3 9.5h8.5a4.5 4.5 0 0 1 4.5 4.5v1" {...STROKE} />
      {/* Stem */}
      <path d="M8.5 9.5V6.5" {...STROKE} />
      {/* Lever, hinged at the stem */}
      <motion.path
        d="M8.5 6.5h6"
        {...STROKE}
        style={{ originX: 0, originY: 0.5 }}
        initial={false}
        animate={{ rotate: open ? -32 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      />
      {/* Water, only while the tap is on */}
      <motion.path
        d="M16 17.2c.75 1 1.25 1.7 1.25 2.3a1.25 1.25 0 0 1-2.5 0c0-.6.5-1.3 1.25-2.3Z"
        fill="currentColor"
        className="text-brass-light"
        initial={false}
        animate={
          reduceMotion
            ? { opacity: open ? 1 : 0, y: 0 }
            : open
              ? { opacity: [0, 1, 1, 0], y: [-2.5, 0, 2, 3.5] }
              : // Closed: the odd idle drip, swelling slowly at the spout before it lets go.
                { opacity: [0, 0.75, 0.75, 0], y: [-2.5, -1, 2.5, 4] }
        }
        transition={
          reduceMotion
            ? { duration: 0.2 }
            : open
              ? { duration: 1.1, ease: EASE_ENTER, repeat: Infinity, repeatDelay: 0.5, times: [0, 0.25, 0.75, 1] }
              : { duration: 1.8, ease: 'easeIn', repeat: Infinity, repeatDelay: 5, times: [0, 0.6, 0.9, 1] }
        }
      />
    </svg>
  )
}
