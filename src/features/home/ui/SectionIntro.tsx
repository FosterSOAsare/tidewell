import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { EASE_ENTER, VIEWPORT } from '@/shared/motion/ease'
import { WordsReveal } from '@/shared/motion/WordsReveal'

type Props = {
  num: string
  label: string
  title: string
  /** Words of the title to set in brass italic. */
  emphasis?: string[]
  children?: ReactNode
  id?: string
  tone?: 'light' | 'dark'
}

/** Numbered label + serif heading (+ lede) that opens each home page section. The heading rises word by word. */
export function SectionIntro({ num, label, title, emphasis, children, id, tone = 'light' }: Props) {
  const dark = tone === 'dark'
  return (
    <div>
      <motion.p
        className={`flex items-baseline gap-3 eyebrow ${dark ? 'text-fog' : 'text-slate'}`}
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.9, ease: EASE_ENTER }}
      >
        <span className={`font-mono font-normal ${dark ? 'text-brass-light' : 'text-brass'}`}>{num}</span>
        {label}
      </motion.p>
      <h2
        id={id}
        className={`mt-6 font-display text-[clamp(2.6rem,5.2vw,4.6rem)] leading-[0.98] font-light tracking-[-0.035em] text-balance ${
          dark ? 'text-bone' : 'text-deep-tide'
        }`}
      >
        <WordsReveal text={title} emphasis={emphasis} delay={0.1} />
      </h2>
      {children && (
        <motion.p
          className={`mt-7 max-w-xl text-lg leading-relaxed ${dark ? 'text-bone/70' : 'text-slate'}`}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 1, ease: EASE_ENTER, delay: 0.35 }}
        >
          {children}
        </motion.p>
      )}
    </div>
  )
}
