import { motion } from 'motion/react'
import { playChime } from '@/shared/lib/sounds'
import { useColorMode } from '@/shared/lib/useColorMode'

/**
 * Light / dark switch: a circle half filled, like a tide line. The filled half turns over
 * to the other side when the mode changes.
 */
export function ThemeToggle({ onDark, className = '' }: { onDark: boolean; className?: string }) {
  const [mode, setMode] = useColorMode()
  const dark = mode === 'dark'

  return (
    <button
      type="button"
      onClick={() => {
        playChime(dark ? 'up' : 'down')
        setMode(dark ? 'light' : 'dark')
      }}
      data-sound="custom"
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={dark}
      className={`grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border transition-colors duration-300 ${
        onDark ? 'border-bone/25 text-bone hover:border-bone/60' : 'border-ink/15 text-deep-tide hover:border-deep-tide/50'
      } ${className}`}
    >
      <motion.svg viewBox="0 0 20 20" className="size-4" aria-hidden initial={false} animate={{ rotate: dark ? 180 : 0 }} transition={{ type: 'spring', stiffness: 200, damping: 18 }}>
        <circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5Z" fill="currentColor" />
      </motion.svg>
    </button>
  )
}
