import { motion } from 'motion/react'
import { CountUp } from '@/shared/motion/CountUp'
import { EASE_ENTER, VIEWPORT } from '@/shared/motion/ease'
import type { Price } from '../../../data/pricing'

/**
 * One line of the price list, set like a tailor's price card: the work, a dotted leader drawn
 * out to the price, and the detail beneath. Hovering warms the leader to brass.
 */
export function PriceRow({ price, index }: { price: Price; index: number }) {
  const delay = 0.08 + index * 0.07

  return (
    <motion.li
      className="group border-b border-stone py-7"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.8, ease: EASE_ENTER, delay }}
    >
      {/* On phones the code sits above, leaving the line to the work and its price */}
      <span className="mb-2 block font-mono text-[0.7rem] text-brass sm:hidden">{price.code}</span>
      <div className="flex items-baseline gap-3 sm:gap-4">
        <span className="hidden w-14 shrink-0 font-mono text-[0.7rem] text-brass sm:block">{price.code}</span>
        <h3 className="font-display text-[1.3rem] leading-tight font-light tracking-[-0.01em] text-ink transition-transform duration-500 ease-enter group-hover:translate-x-1 sm:text-[1.65rem]">
          {price.item}
        </h3>
        <motion.span
          aria-hidden
          className="mx-1 h-0 min-w-6 flex-1 origin-left border-b border-dotted border-ink/30 transition-colors duration-300 group-hover:border-brass"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.1, ease: EASE_ENTER, delay: delay + 0.15 }}
        />
        <span className="shrink-0 text-right whitespace-nowrap">
          {price.from && <span className="mr-1.5 font-mono text-[0.62rem] sm:mr-2 sm:text-[0.66rem] tracking-[0.12em] text-fog uppercase">from</span>}
          <span className="font-mono text-[0.95rem] text-deep-tide sm:text-[1.05rem] tabular-nums">
            <CountUp text={price.amount} delay={delay + 0.1} />
          </span>
        </span>
      </div>
      <p className="mt-2 text-[0.92rem] sm:pl-[4.5rem] leading-relaxed text-slate">{price.detail}</p>
    </motion.li>
  )
}
