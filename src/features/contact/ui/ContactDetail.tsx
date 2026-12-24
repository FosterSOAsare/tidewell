import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { EASE_ENTER, VIEWPORT } from '@/shared/motion/ease'

type Props = { num: string; label: string; children: ReactNode; note?: string; index: number }

/** One column of the details grid: a brass rule that draws in, a label, the detail, and a quiet note. */
export function ContactDetail({ num, label, children, note, index }: Props) {
  const delay = 0.1 + index * 0.08

  return (
    <motion.div
      className="relative pt-7"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, ease: EASE_ENTER, delay }}
    >
      <motion.span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left bg-brass"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.2, ease: EASE_ENTER, delay: delay + 0.1 }}
      />
      <dt className="flex gap-3 font-mono text-[0.68rem] tracking-[0.14em] text-slate uppercase">
        <span className="text-brass">{num}</span>
        {label}
      </dt>
      <dd className="mt-5">
        <div className="text-ink">{children}</div>
        {note && <p className="mt-3 max-w-[16rem] text-[0.88rem] leading-relaxed text-slate">{note}</p>}
      </dd>
    </motion.div>
  )
}
