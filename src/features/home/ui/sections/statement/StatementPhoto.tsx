import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import type { STATEMENT } from '../../../data/statement'

type Photo = (typeof STATEMENT)['photo']

/**
 * The statement photograph, tied to the scroll: its frame opens from a narrower crop as it rises
 * into view, and the picture drifts and settles inside the frame as you pass.
 */
export function StatementPhoto({ photo }: { photo: Photo }) {
  const frame = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] })

  const clipPath = useTransform(scrollYProgress, [0, 0.45], ['inset(14% 10% 14% 10% round 4px)', 'inset(0% 0% 0% 0% round 4px)'])
  const y = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.22, 1.06])

  return (
    <motion.div ref={frame} style={{ clipPath }} className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
      <motion.img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        style={{ y, scale }}
        className="absolute inset-0 size-full object-cover"
      />
    </motion.div>
  )
}
