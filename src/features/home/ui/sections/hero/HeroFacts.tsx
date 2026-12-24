import { Link } from 'react-router'
import { motion } from 'motion/react'
import { HERO_FACTS } from '../../../data/hero'
import { EASE_ENTER } from './motion'

/** The three promises along the hero's bottom edge, with a scroll cue. The rule draws in first. */
export function HeroFacts({ show }: { show: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-10">
      <motion.div
        aria-hidden
        className="h-px origin-left bg-bone/15"
        initial={{ scaleX: 0 }}
        animate={show ? { scaleX: 1 } : undefined}
        transition={{ duration: 1.6, ease: EASE_ENTER, delay: 1 }}
      />
      {/* Phones: a numbered list with hairlines between. Wider: three columns side by side. */}
      <div className="grid pb-6 sm:grid-cols-3 sm:gap-6 sm:py-7 lg:grid-cols-[1fr_1fr_1fr_auto] lg:gap-10">
        {HERO_FACTS.map((fact, i) => (
          <motion.div
            key={fact.title}
            className={`grid grid-cols-[2rem_1fr] items-baseline py-4 sm:block sm:border-0 sm:py-0 ${i < HERO_FACTS.length - 1 ? 'border-b border-bone/10' : ''}`}
            initial={{ opacity: 0, y: 16 }}
            animate={show ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1, ease: EASE_ENTER, delay: 1.25 + i * 0.1 }}
          >
            <span aria-hidden className="font-mono text-[0.68rem] text-brass-light sm:mb-2 sm:block">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <p className="font-display text-lg leading-tight text-bone">{fact.title}</p>
              <p className="mt-1 text-[0.85rem] leading-snug text-bone/55">{fact.body}</p>
            </div>
          </motion.div>
        ))}
        <motion.div
          className="hidden self-center lg:block"
          initial={{ opacity: 0 }}
          animate={show ? { opacity: 1 } : undefined}
          transition={{ duration: 1, delay: 1.7 }}
        >
          <Link
            to={{ hash: 'services' }}
            className="flex items-center gap-4 font-mono text-[0.66rem] tracking-[0.16em] text-bone/50 uppercase no-underline transition-colors hover:text-bone"
          >
            Scroll
            <span aria-hidden className="relative block h-12 w-px overflow-hidden bg-bone/15">
              <span className="hero-trickle absolute top-0 left-1/2 block h-3 w-[3px] -translate-x-1/2 rounded-full bg-brass-light" />
            </span>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
