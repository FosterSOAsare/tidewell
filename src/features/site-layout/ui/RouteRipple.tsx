import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { playWhoosh } from '@/shared/lib/sounds'
import { EASE_ENTER } from '@/shared/motion/ease'
import { Mark } from '@/shared/ui/Mark'

/**
 * Between pages: a deep-tide pool covers the screen, the drop mark sits at its centre,
 * and the pool draws back in a widening ring to reveal the new page.
 */
export function RouteRipple() {
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()
  const first = useRef(true)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (reduceMotion) return
    playWhoosh('in', 0.09)
    setRun((n) => n + 1)
  }, [pathname, reduceMotion])

  return (
    <AnimatePresence>
      {run > 0 && (
        <motion.div
          key={run}
          aria-hidden
          className="tone-fixed pointer-events-none fixed inset-0 z-[95] grid place-items-center bg-deep-tide text-brass-light"
          initial={{ clipPath: 'circle(150% at 50% 50%)' }}
          animate={{ clipPath: 'circle(0% at 50% 50%)' }}
          transition={{ duration: 1.1, ease: EASE_ENTER, delay: 0.25 }}
          onAnimationComplete={() => setRun(0)}
        >
          <motion.span initial={{ scale: 1, opacity: 1 }} animate={{ scale: 0.6, opacity: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <Mark size={64} />
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
