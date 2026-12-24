import { motion, useReducedMotion } from 'motion/react'
import { playDrip, unlockAudio } from '@/shared/lib/sounds'
import { useSoundOn } from '@/shared/lib/useSoundOn'

const BARS = [0.45, 1, 0.7, 0.35]

type Props = {
  /** 'text' for the footer and menu ("Sound on"), 'icon' for the round header button. */
  variant?: 'text' | 'icon'
  onDark?: boolean
  className?: string
}

/**
 * Turns the site's sounds on or off. Four little bars ripple while sound is on and lie flat when off;
 * switching on plays a drip straight away so you hear what you turned on.
 */
export function SoundToggle({ variant = 'text', onDark = false, className = '' }: Props) {
  const [on, setOn] = useSoundOn()
  const reduceMotion = useReducedMotion()

  const toggle = () => {
    if (!on) {
      unlockAudio()
      playDrip({ force: true, pitch: 0.6 })
    }
    setOn(!on)
  }

  const bars = (
    <span aria-hidden className="flex h-3 items-end gap-[2px]">
      {BARS.map((h, i) => (
        <motion.span
          key={i}
          className="w-[2px] origin-bottom rounded-full bg-current"
          style={{ height: `${h * 100}%` }}
          initial={false}
          animate={on && !reduceMotion ? { scaleY: [1, 0.35 + h * 0.3, 1] } : { scaleY: on ? 1 : 0.25 }}
          transition={on && !reduceMotion ? { duration: 0.9 + i * 0.15, repeat: Infinity, ease: 'easeInOut', delay: i * 0.1 } : { duration: 0.4 }}
        />
      ))}
    </span>
  )

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-pressed={on}
        aria-label={on ? 'Turn sound off' : 'Turn sound on'}
        title={on ? 'Sound on' : 'Sound off'}
        data-sound="custom"
        className={`grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border transition-colors duration-300 ${
          onDark ? 'border-bone/25 text-bone hover:border-bone/60' : 'border-ink/15 text-deep-tide hover:border-deep-tide/50'
        } ${className}`}
      >
        {bars}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      data-sound="custom"
      className={`group inline-flex cursor-pointer items-center gap-3 font-mono text-[0.68rem] tracking-[0.14em] uppercase transition-colors ${className}`}
    >
      {bars}
      Sound {on ? 'on' : 'off'}
    </button>
  )
}
