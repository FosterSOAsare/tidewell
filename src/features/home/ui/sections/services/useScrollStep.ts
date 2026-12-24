import { useCallback, useState, type RefObject } from 'react'
import { useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'

/**
 * Splits the scroll through a tall track into `count` equal steps and reports which one you're on.
 * `goTo(i)` scrolls the page to the middle of step i, so a click or a focus lands on the same state.
 */
export function useScrollStep(track: RefObject<HTMLElement | null>, count: number) {
  const [step, setStep] = useState(0)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setStep(Math.min(count - 1, Math.max(0, Math.floor(p * count))))
  })

  const goTo = useCallback(
    (i: number) => {
      const el = track.current
      if (!el) return
      const top = el.getBoundingClientRect().top + window.scrollY
      const travel = el.offsetHeight - window.innerHeight
      window.scrollTo({ top: top + (travel * (i + 0.5)) / count, behavior: reduceMotion ? 'auto' : 'smooth' })
    },
    [track, count, reduceMotion],
  )

  return { step, goTo, progress: scrollYProgress }
}
