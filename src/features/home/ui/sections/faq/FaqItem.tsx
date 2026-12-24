import { useId } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EASE_ENTER } from '@/shared/motion/ease'

type Props = { question: string; answer: string; open: boolean; onToggle: () => void }

/** One question. The answer opens with a smooth height change; the + turns into ×. */
export function FaqItem({ question, answer, open, onToggle }: Props) {
  const id = useId()

  return (
    <div className="border-b border-stone">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="group flex w-full items-baseline justify-between gap-8 py-7 text-left"
        >
          <span className={`font-display text-[1.45rem] leading-snug transition-colors duration-200 ${open ? 'text-deep-tide' : 'text-ink group-hover:text-deep-tide'}`}>
            {question}
          </span>
          <motion.span
            aria-hidden
            className="font-mono text-xl leading-none text-brass"
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          >
            +
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            role="region"
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ height: { duration: 0.5, ease: EASE_ENTER }, opacity: { duration: 0.3 } }}
          >
            <p className="max-w-xl pb-8 leading-relaxed text-graphite">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
