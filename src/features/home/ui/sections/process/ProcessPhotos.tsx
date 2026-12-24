import { AnimatePresence, motion } from 'motion/react'
import { EASE_ENTER } from '@/shared/motion/ease'
import type { ProcessStep } from '../../../data/process'

/**
 * The step photographs, stacked. Reaching a step wipes its picture up over the last one
 * (and scrolling back peels it away), with the step's number set large in the corner.
 */
export function ProcessPhotos({ steps, active }: { steps: ProcessStep[]; active: number }) {
  return (
    <div className="relative aspect-[4/5] max-h-[calc(100svh-17rem)] w-full overflow-hidden rounded-sm bg-stone">
      {steps.map((step, i) => (
        <motion.img
          key={step.title}
          src={step.photo.src}
          alt={i === active ? step.photo.alt : ''}
          aria-hidden={i !== active}
          width={step.photo.width}
          height={step.photo.height}
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
          initial={false}
          animate={{
            clipPath: i <= active ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
            scale: i === active ? 1 : 1.12,
          }}
          transition={{ duration: 1.2, ease: EASE_ENTER }}
        />
      ))}

      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-transparent" />

      <div aria-hidden className="absolute right-6 bottom-5 left-6 flex items-end justify-between gap-6 text-bone">
        <span className="relative block h-[5.5rem] w-[6.5rem] overflow-hidden font-display text-[5.5rem] leading-none font-light tracking-[-0.04em]">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span
              key={active}
              className="absolute inset-0"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.7, ease: EASE_ENTER }}
            >
              {String(active + 1).padStart(2, '0')}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="pb-2 text-right font-mono text-[0.68rem] tracking-[0.12em] text-bone/75 uppercase">{steps[active].when}</span>
      </div>
    </div>
  )
}
