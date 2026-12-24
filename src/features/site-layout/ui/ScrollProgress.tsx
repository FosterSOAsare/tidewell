import { motion, useScroll, useSpring } from 'motion/react'

/** A brass hairline along the bottom of the header capsule, filling as you read down the page. */
export function ScrollProgress({ className = '' }: { className?: string }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })

  return (
    <span aria-hidden className={`pointer-events-none absolute inset-x-8 bottom-0 h-px overflow-hidden ${className}`}>
      <motion.span className="absolute inset-0 origin-left bg-brass" style={{ scaleX }} />
    </span>
  )
}
