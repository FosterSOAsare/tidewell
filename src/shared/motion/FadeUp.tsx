import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { EASE_ENTER, VIEWPORT } from './ease'

type Props = { delay?: number; distance?: number; className?: string; children: ReactNode; as?: 'div' | 'li' | 'p' | 'figure' }

/** Fades and lifts into place the first time it scrolls into view. */
export function FadeUp({ delay = 0, distance = 28, className, children, as = 'div' }: Props) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.1, ease: EASE_ENTER, delay }}
    >
      {children}
    </Tag>
  )
}
