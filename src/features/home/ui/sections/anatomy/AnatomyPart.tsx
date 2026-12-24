import { motion } from 'motion/react'
import { EASE_ENTER } from '@/shared/motion/ease'

type Props = { index: number; name: string; note: string; active: boolean }

/** One line of the parts list. The part being shown lights up and opens to its note. */
export function AnatomyPart({ index, name, note, active }: Props) {
  return (
    <li className="border-b border-stone">
      <div className="flex items-baseline gap-4 py-3.5">
        <span className={`font-mono text-[0.7rem] transition-colors duration-500 ${active ? 'text-brass' : 'text-fog'}`}>
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className={`font-display text-[1.35rem] leading-tight transition-colors duration-500 ${active ? 'text-deep-tide' : 'text-slate/70'}`}>{name}</span>
      </div>
      <motion.p
        className="overflow-hidden pl-9 text-[0.92rem] leading-relaxed text-slate"
        initial={false}
        animate={{ height: active ? 'auto' : 0, opacity: active ? 1 : 0 }}
        transition={{ duration: 0.6, ease: EASE_ENTER }}
      >
        <span className="block pb-4">{note}</span>
      </motion.p>
    </li>
  )
}
