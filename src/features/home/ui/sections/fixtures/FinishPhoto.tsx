import { useRef, type ReactNode } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { EASE_ENTER } from '@/shared/motion/ease'
import type { Finish } from '../../../data/fixtures'
import { IMAGES } from '../../../data/images'
import { CornerTicks } from './CornerTicks'
import { glowFor } from './glow'

/**
 * The bathroom photograph as the stage. It opens out as it arrives and drifts with the scroll;
 * the room takes on a wash of the chosen metal, and a sheen of it sweeps across on every change.
 * `children` floats over the lower left on large screens.
 */
export function FinishPhoto({ finish, children }: { finish: Finish; children?: ReactNode }) {
  const photo = IMAGES.bathroomWalnut
  const frame = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const color = glowFor(finish.metal)

  return (
    <figure className="relative">
      <motion.div
        ref={frame}
        className="relative isolate h-[clamp(18rem,62vh,34rem)] overflow-hidden rounded-sm bg-graphite"
        initial={{ clipPath: 'inset(8% 10% 8% 10% round 4px)' }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 4px)' }}
        viewport={{ once: true, margin: '0px 0px -20% 0px' }}
        transition={{ duration: 0.5, ease: EASE_ENTER }}
      >
        <motion.img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          style={{ y }}
          className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover object-[50%_60%]"
        />

        {/* The room, re-lit in the chosen metal */}
        <motion.div
          aria-hidden
          className="absolute inset-0 mix-blend-soft-light"
          initial={false}
          animate={{ backgroundColor: color, opacity: finish.metal === 'chrome' ? 0.35 : 0.6 }}
          transition={{ duration: 0.3, ease: EASE_ENTER }}
        />

        {/* A sheen of the new metal passing over */}
        <AnimatePresence initial={false}>
          <motion.div
            key={finish.name}
            aria-hidden
            className="absolute inset-y-0 -left-1/2 w-1/2 mix-blend-screen"
            style={{ background: `linear-gradient(100deg, transparent 0%, ${color}55 50%, transparent 100%)` }}
            initial={{ x: '0%', opacity: 1 }}
            animate={{ x: '400%', opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
          />
        </AnimatePresence>

        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-ink/30" />
        <CornerTicks />

        <figcaption className="absolute top-9 left-9 flex gap-5 font-mono text-[0.68rem] tracking-[0.12em] text-bone/70 uppercase sm:top-11 sm:left-12">
          <span className="text-brass-light">Pl. 09</span>
          <span>Twin basins, concealed supply</span>
        </figcaption>

        {children && <div className="absolute bottom-12 left-12 hidden w-[27rem] lg:block">{children}</div>}
      </motion.div>

      {children && <div className="mt-28 lg:hidden">{children}</div>}
    </figure>
  )
}
