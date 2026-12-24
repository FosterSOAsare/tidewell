import { motion } from 'motion/react'
import type { Finish } from '../../../data/fixtures'

type Props = { finish: Finish; selected: boolean; onChoose: () => void }

/** One finish in the picker: a metal swatch and its name. A brass rule slides to the chosen one. */
export function FinishSwatch({ finish, selected, onChoose }: Props) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onChoose}
      onMouseEnter={onChoose}
      className="group relative flex w-full cursor-pointer items-center gap-4 py-6 text-left focus-visible:outline-offset-4 focus-visible:outline-brass-light"
    >
      {selected && (
        <motion.span
          layoutId="finish-rule"
          aria-hidden
          className="absolute inset-x-0 -top-px h-px bg-brass-light"
          transition={{ type: 'spring', stiffness: 520, damping: 42 }}
        />
      )}
      <span
        aria-hidden
        className={`size-9 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12),0_6px_18px_-6px_rgb(0_0_0/0.6)] transition-transform duration-200 ease-enter ${finish.swatch} ${
          selected ? 'scale-110' : 'group-hover:scale-105'
        }`}
      />
      <span className={`text-[0.92rem] leading-snug transition-colors duration-300 ${selected ? 'text-bone' : 'text-bone/50 group-hover:text-bone/80'}`}>
        {finish.name}
      </span>
    </button>
  )
}
