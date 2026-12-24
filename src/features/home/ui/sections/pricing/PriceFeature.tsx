import { motion } from 'motion/react'
import { CountUp } from '@/shared/motion/CountUp'
import { EASE_ENTER, VIEWPORT } from '@/shared/motion/ease'
import type { Price } from '../../../data/pricing'

/** The diagnostic visit, set apart: a dark card with its price large, and what every price includes. */
export function PriceFeature({ price, promises }: { price: Price; promises: readonly string[] }) {
  return (
    <article className="tone-fixed relative isolate overflow-hidden rounded-sm bg-deep-tide p-4 text-bone sm:p-10">
      {/* A slow brass light drifting across the card */}
      <motion.div
        aria-hidden
        className="absolute -top-1/3 -right-1/3 -z-10 size-[28rem] rounded-full bg-brass/25 blur-3xl"
        animate={{ x: [0, -60, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      <p className="flex justify-between font-mono text-[0.7rem] tracking-[0.14em] text-bone/60 uppercase">
        <span className="text-brass-light">{price.code}</span>
        <span>Where every job starts</span>
      </p>

      <h3 className="mt-12 font-display text-[2rem] leading-tight font-light tracking-[-0.02em]">{price.item}</h3>
      <p className="mt-2 font-display text-[clamp(4.5rem,8vw,6.5rem)] leading-none font-light tracking-[-0.045em] text-brass-light tabular-nums">
        <CountUp text={price.amount} duration={1.2} />
      </p>
      <p className="mt-6 max-w-xs leading-relaxed text-bone/70">{price.detail}</p>

      <ul className="mt-10 border-t border-bone/15">
        {promises.map((p, i) => (
          <motion.li
            key={p}
            className="flex items-baseline gap-4 border-b border-bone/15 py-3.5 text-[0.92rem] text-bone/85"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.8, ease: EASE_ENTER, delay: 0.3 + i * 0.08 }}
          >
            <span aria-hidden className="font-mono text-[0.7rem] text-brass-light">
              {String(i + 1).padStart(2, '0')}
            </span>
            {p}
          </motion.li>
        ))}
      </ul>
    </article>
  )
}
