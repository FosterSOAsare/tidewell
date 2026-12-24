import { motion, useTransform, type MotionValue } from 'motion/react'

/** One hairline segment of the progress rule; fills with brass as its step is scrolled through. */
export function ProgressTick({ progress, index, count }: { progress: MotionValue<number>; index: number; count: number }) {
  const fill = useTransform(progress, (p) => Math.min(1, Math.max(0, p * count - index)))

  return (
    <li className="relative h-px flex-1 overflow-hidden bg-stone">
      <motion.span className="absolute inset-0 origin-left bg-brass" style={{ scaleX: fill }} />
    </li>
  )
}
