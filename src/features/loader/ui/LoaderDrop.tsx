import { useId } from 'react'
import { motion, useTransform, type MotionValue } from 'motion/react'

/** The brand droplet in a 160 × 230 box (the same proportions as the mark and the hero's drop). */
const DROP = 'M80 0C124.2 55.1 160 106 160 150.1A80 79.9 0 0 1 0 150.1C0 106 35.8 55.1 80 0Z'
const W = 160
const H = 230

/** A run of gentle waves wider than the drop, so it can slide sideways without a seam. */
const WAVE = (() => {
  let d = 'M-160 8'
  for (let x = -160; x < 400; x += 80) d += ' q20 -8 40 0 t40 0'
  return `${d} V${H + 20} H-160 Z`
})()

/**
 * The drop, drawn in one line, filling with water as `progress` runs 0 → 1.
 * The water's surface waves gently as it rises.
 */
export function LoaderDrop({ progress, className = '' }: { progress: MotionValue<number>; className?: string }) {
  const id = `loader-drop-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  // The surface sits just above the bottom when empty and clears the tip when full.
  const level = useTransform(progress, [0, 1], [H - 6, -14])

  return (
    <svg viewBox={`-2 -2 ${W + 4} ${H + 4}`} className={className} aria-hidden>
      <defs>
        <clipPath id={id}>
          <path d={DROP} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${id})`}>
        <motion.g style={{ y: level }}>
          <path d={WAVE} className="loader-wave fill-current opacity-35" />
          <g transform="translate(0 6)">
            <path d={WAVE} className="loader-wave loader-wave--slow fill-current" />
          </g>
        </motion.g>
      </g>

      <path d={DROP} pathLength={1} fill="none" stroke="currentColor" strokeWidth="1.8" className="loader-outline" />
    </svg>
  )
}
