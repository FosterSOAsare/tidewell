import { useEffect } from 'react'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { COMPANY } from '@/shared/config/company'
import { EASE_ENTER } from '@/shared/motion/ease'
import { playAlert } from '@/shared/lib/sounds'
import { useUrgent } from '@/shared/lib/useUrgent'
import { BUTTON, btn } from '@/shared/styles/recipes'
import { HEADER_LINKS } from '../data/navigation'
import { SoundToggle } from './SoundToggle'

/**
 * The small-screen menu: a full-height deep-tide panel that pours down from the top,
 * with the sections set large and numbered, and the phone, hours, urgent mode and sound at its foot.
 * Locks the page behind it and closes on Escape.
 */
export function MobileMenu({ onClose }: { onClose: () => void }) {
  const [, setUrgent] = useUrgent()
  useEffect(() => {
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <motion.div
      id="mobile-menu"
      className="tone-fixed fixed inset-0 z-30 flex flex-col overflow-y-auto bg-deep-tide px-4 pt-28 pb-10 text-bone sm:px-10 lg:hidden"
      initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 0.7, ease: EASE_ENTER }}
    >
      <nav aria-label="Main, mobile">
        <ul className="border-t border-bone/15">
          {HEADER_LINKS.map((link, i) => (
            <motion.li
              key={link.hash}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_ENTER, delay: 0.15 + i * 0.05 }}
            >
              <Link
                to={{ pathname: '/', hash: link.hash }}
                onClick={onClose}
                className="flex items-baseline gap-5 border-b border-bone/15 py-5 font-display text-[2.1rem] leading-none font-light text-bone no-underline"
              >
                <span className="font-mono text-xs text-brass-light">{String(i + 1).padStart(2, '0')}</span>
                {link.label}
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>

      <motion.div
        className="mt-auto grid gap-8 pt-14"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.45 }}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <Link to={{ pathname: '/', hash: 'book' }} onClick={onClose} className={btn('accent', BUTTON.lg)}>
            Book a visit
          </Link>
          <a href={COMPANY.phoneHref} className={`${BUTTON.base} ${BUTTON.lg} border border-bone/25 font-mono text-[0.9rem] text-bone hover:bg-bone/10`}>
            {COMPANY.phone}
          </a>
          <button
            type="button"
            onClick={() => {
              onClose()
              playAlert(true)
              setUrgent(true)
            }}
            className={`${BUTTON.base} ${BUTTON.lg} cursor-pointer gap-3 border border-signal/70 text-bone hover:bg-signal sm:col-span-2`}
          >
            <span aria-hidden className="size-2 animate-pulse-signal rounded-full bg-signal" />
            It’s urgent
          </button>
        </div>
        <dl className="grid gap-2 text-[0.85rem]">
          {COMPANY.hours.map((h) => (
            <div key={h.days} className="flex justify-between gap-6 border-b border-bone/10 pb-2">
              <dt className="text-bone/55">{h.days}</dt>
              <dd className="font-mono text-[0.78rem] text-bone/85">{h.time}</dd>
            </div>
          ))}
        </dl>
        <SoundToggle className="justify-self-start text-bone/60 hover:text-bone" />
      </motion.div>
    </motion.div>
  )
}
