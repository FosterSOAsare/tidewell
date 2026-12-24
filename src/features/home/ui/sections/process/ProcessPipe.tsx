import { motion, type MotionValue } from 'motion/react'

/** The vertical supply line beside the steps: a pale track that fills with copper as you scroll down it. */
export function ProcessPipe({ progress }: { progress: MotionValue<number> }) {
  return (
    <div aria-hidden className="absolute top-3 bottom-3 left-[0.6875rem] w-[3px] rounded-full bg-ink/10">
      <motion.div
        className="absolute inset-0 origin-top rounded-full bg-linear-to-b from-[#e2a982] via-[#b8754e] to-[#95522f]"
        style={{ scaleY: progress }}
      />
    </div>
  )
}
