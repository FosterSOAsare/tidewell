import { motion, useTransform, type MotionValue } from 'motion/react'

/** The loading percentage, set large: 000 → 100, following `progress`. */
export function LoaderCount({ progress, className = '' }: { progress: MotionValue<number>; className?: string }) {
  const text = useTransform(progress, (p) => String(Math.round(Math.min(1, Math.max(0, p)) * 100)).padStart(3, '0'))

  return (
    <p aria-hidden className={`flex items-start font-display leading-none font-light tracking-[-0.05em] tabular-nums ${className}`}>
      <motion.span>{text}</motion.span>
      <span className="mt-[0.18em] ml-1 font-mono text-[0.16em] tracking-normal opacity-60">%</span>
    </p>
  )
}
