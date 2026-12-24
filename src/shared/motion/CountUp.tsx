import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

/**
 * Counts the first number in `text` up from zero when it scrolls into view,
 * keeping everything around it ("from $", commas) intact.
 */
export function CountUp({ text, duration = 1.6, delay = 0 }: { text: string; duration?: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    const match = text.match(/\d[\d,]*/)
    if (!el || !match || match.index === undefined || !inView || reduceMotion) return

    const before = text.slice(0, match.index)
    const after = text.slice(match.index + match[0].length)
    const target = Number(match[0].replace(/,/g, ''))
    const controls = animate(0, target, {
      duration,
      delay,
      ease: [0.2, 0, 0, 1],
      onUpdate: (n) => {
        el.textContent = `${before}${Math.round(n).toLocaleString('en-US')}${after}`
      },
    })
    return () => controls.stop()
  }, [inView, reduceMotion, text, duration, delay])

  return (
    <span ref={ref} aria-label={text}>
      {text}
    </span>
  )
}
