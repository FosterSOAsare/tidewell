import { useEffect, useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { EASE_ENTER } from '@/shared/motion/ease'
import type { ProcessStep } from '../../../data/process'

type Props = { step: ProcessStep; index: number; active: boolean; reached: boolean; onReach: () => void }

/**
 * One step on the line. Its brass fitting fills once the copper reaches it, and it brightens
 * while it holds the middle of the screen; the others rest dimmed.
 */
export function ProcessStepItem({ step, index, active, reached, onReach }: Props) {
  const ref = useRef<HTMLLIElement>(null)
  const centred = useInView(ref, { margin: '-45% 0px -45% 0px' })

  useEffect(() => {
    if (centred) onReach()
  }, [centred, onReach])

  return (
    <li ref={ref} className="relative pl-14 lg:flex lg:min-h-[58svh] lg:items-center lg:pl-20">
      {/* The fitting on the line */}
      <span
        aria-hidden
        className={`absolute top-2 left-0 grid size-[1.625rem] place-items-center rounded-full border transition-colors duration-500 lg:top-1/2 lg:-translate-y-1/2 ${
          reached ? 'border-brass bg-paper' : 'border-ink/20 bg-linen'
        }`}
      >
        <span className={`size-2 rounded-full transition-all duration-500 ease-enter ${reached ? 'scale-100 bg-brass' : 'scale-50 bg-ink/20'}`} />
      </span>

      <motion.div
        className="py-10 lg:py-0"
        initial={false}
        animate={{ opacity: active ? 1 : 0.32, x: active ? 0 : -6 }}
        transition={{ duration: 0.7, ease: EASE_ENTER }}
      >
        <p className="font-mono text-[0.75rem] tracking-wide text-brass">
          {String(index + 1).padStart(2, '0')} · {step.when}
        </p>
        <h3 className="mt-4 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.02] font-light tracking-[-0.025em] text-deep-tide">
          {step.title}
        </h3>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-graphite">{step.body}</p>
      </motion.div>
    </li>
  )
}
