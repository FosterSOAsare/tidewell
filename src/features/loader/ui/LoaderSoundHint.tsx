import { motion } from 'motion/react'
import { EASE_ENTER } from '@/shared/motion/ease'

/**
 * A small "Tap for sound" line under the drop while the browser is still blocking sound. Nothing
 * waits on it: a tap anywhere on the loader (or any key) wakes the sound, and the line goes.
 */
export function LoaderSoundHint() {
  return (
    <motion.p
      aria-hidden
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 0.7, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      transition={{ duration: 0.5, delay: 0.2, ease: EASE_ENTER }}
      className="absolute inset-x-0 top-[calc(50%+min(9.5rem,32vw)*0.72+2rem)] flex items-center justify-center gap-3 font-mono text-[0.64rem] tracking-[0.16em] uppercase"
    >
      <span className="flex h-3 items-end gap-[2px]">
        {[0.45, 1, 0.7, 0.35].map((h, i) => (
          <motion.span
            key={i}
            className="w-[2px] origin-bottom rounded-full bg-current"
            style={{ height: `${h * 100}%` }}
            animate={{ scaleY: [1, 0.3 + h * 0.3, 1] }}
            transition={{ duration: 0.9 + i * 0.15, repeat: Infinity, ease: 'easeInOut', delay: i * 0.1 }}
          />
        ))}
      </span>
      Tap for sound
    </motion.p>
  )
}
