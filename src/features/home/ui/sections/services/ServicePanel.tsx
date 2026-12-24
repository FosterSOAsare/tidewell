import { Link } from 'react-router'
import { motion } from 'motion/react'
import { EASE_ENTER } from '@/shared/motion/ease'
import type { Service } from '../../../data/services'
import { formatFromPrice } from '../../../lib/formatPrice'

type Props = {
  service: Service
  index: number
  /** Position relative to the open panel: 0 is open, negative sits to its left. */
  offset: number
  onSelect: () => void
}

const SPRING = { type: 'spring', stiffness: 160, damping: 26, mass: 0.9 } as const

/** How far a closed panel turns away: like walls of a corridor, angled toward the open one. */
const foldFor = (offset: number) => (offset === 0 ? 0 : -Math.sign(offset) * Math.min(34, 16 + Math.abs(offset) * 5))

/**
 * One tall photograph panel. Closed, it folds back in 3D and shows its number and a vertical name
 * under a tint; open, it faces you, widens, and the name, summary and price rise in.
 * A closed panel brings itself open when clicked; the open one links to booking.
 */
export function ServicePanel({ service, index, offset, onSelect }: Props) {
  const num = String(index + 1).padStart(2, '0')
  const active = offset === 0

  return (
    <motion.li
      className="tone-fixed relative min-w-0 basis-0 overflow-hidden rounded-sm bg-ink"
      initial={false}
      animate={{ flexGrow: active ? 5.5 : 1, rotateY: foldFor(offset), z: active ? 0 : -70 }}
      transition={SPRING}
    >
      <Link
        to={{ search: `?service=${encodeURIComponent(service.name)}`, hash: 'book' }}
        onFocus={onSelect}
        onClick={(e) => {
          if (active) return
          e.preventDefault()
          onSelect()
        }}
        aria-label={`${service.name}: ${service.summary} ${formatFromPrice(service.from)}. Book a visit.`}
        className="group absolute inset-0 block text-bone no-underline focus-visible:outline-offset-[-6px] focus-visible:outline-brass-light"
      >
        <motion.img
          src={service.photo.src}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
          initial={false}
          animate={{ scale: active ? 1 : 1.18 }}
          transition={{ duration: 1.4, ease: EASE_ENTER }}
        />

        {/* Tint: heavy when closed, a soft floor gradient when open */}
        <motion.div
          aria-hidden
          className="absolute inset-0 bg-deep-tide"
          initial={false}
          animate={{ opacity: active ? 0 : 0.62 }}
          transition={{ duration: 0.6 }}
        />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/25 to-transparent" />

        <span className="absolute top-6 left-6 font-mono text-[0.72rem] tracking-wide text-brass-light">{num}</span>

        {/* Closed: the name, set vertically */}
        <motion.span
          aria-hidden
          className="absolute bottom-8 left-1/2 -translate-x-1/2 rotate-180 font-display text-xl whitespace-nowrap [writing-mode:vertical-rl]"
          initial={false}
          animate={{ opacity: active ? 0 : 1 }}
          transition={{ duration: active ? 0.15 : 0.5, delay: active ? 0 : 0.25 }}
        >
          {service.name}
        </motion.span>

        {/* Open: name, summary, price */}
        <motion.div
          aria-hidden
          className="absolute inset-x-0 bottom-0 w-[min(100%,30rem)] p-8 lg:p-10"
          initial={false}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: active ? 0.8 : 0.2, ease: EASE_ENTER, delay: active ? 0.18 : 0 }}
        >
          <span className="block font-display text-[clamp(2rem,2.8vw,2.75rem)] leading-[1.02] font-light tracking-[-0.025em]">
            {service.name}
          </span>
          <span className="mt-4 block max-w-sm leading-relaxed text-bone/75">{service.summary}</span>
          <span className="mt-7 flex items-center justify-between gap-6 border-t border-bone/20 pt-5">
            <span className="font-mono text-[0.82rem] text-brass-light">{formatFromPrice(service.from)}</span>
            <span className="text-[0.9rem] text-bone">
              Book this visit <span className="inline-block text-brass-light transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </span>
        </motion.div>
      </Link>
    </motion.li>
  )
}
