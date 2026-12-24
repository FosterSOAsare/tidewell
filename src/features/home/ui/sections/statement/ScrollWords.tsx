import { type MotionValue } from 'motion/react'
import { ScrollWord } from './ScrollWord'

type Props = {
  text: string
  progress: MotionValue<number>
  /** The slice of `progress` (0–1) over which these words fill, first word to last. */
  from: number
  to: number
}

/** Splits text into words that fill in one after another across a slice of scroll progress. */
export function ScrollWords({ text, progress, from, to }: Props) {
  const words = text.split(' ')
  const span = (to - from) / words.length

  return words.map((word, i) => (
    <ScrollWord key={`${i}-${word}`} word={word} progress={progress} range={[from + span * i, from + span * (i + 1)]} />
  ))
}
