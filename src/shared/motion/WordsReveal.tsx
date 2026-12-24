import { motion } from 'motion/react'
import { EASE_ENTER, VIEWPORT } from './ease'

type Props = { text: string; emphasis?: string[]; emphasisClass?: string; delay?: number; stagger?: number }

/**
 * Words rise out of a mask one after another when the text scrolls into view.
 * Words in `emphasis` get `emphasisClass` (brass italic by default).
 */
export function WordsReveal({ text, emphasis = [], emphasisClass = 'text-brass italic', delay = 0, stagger = 0.06 }: Props) {
  const words = text.split(' ')
  return (
    <motion.span initial="hidden" whileInView="shown" viewport={VIEWPORT} transition={{ delayChildren: delay, staggerChildren: stagger }}>
      {words.map((word, i) => (
        <span key={i}>
          <span className="-my-[0.12em] inline-block overflow-hidden py-[0.12em] pr-[0.06em] align-bottom">
            <motion.span
              className={`inline-block ${emphasis.includes(word) ? emphasisClass : ''}`}
              variants={{ hidden: { y: '110%' }, shown: { y: '0%' } }}
              transition={{ duration: 1.05, ease: EASE_ENTER }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </motion.span>
  )
}
