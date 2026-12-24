import { motion, useTransform, type MotionValue } from 'motion/react'

type Props = { word: string; progress: MotionValue<number>; range: [number, number] }

/** One word that brightens from a faint ghost to full ink as the reader's scroll reaches it. */
export function ScrollWord({ word, progress, range }: Props) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>{' '}
    </>
  )
}
