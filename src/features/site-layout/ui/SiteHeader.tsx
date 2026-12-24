import { useCallback, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { AnimatePresence } from 'motion/react'
import { playWhoosh } from '@/shared/lib/sounds'
import { useScrolled } from '@/shared/lib/useScrolled'
import { BUTTON, btn } from '@/shared/styles/recipes'
import { Lockup } from '@/shared/ui/Lockup'
import { HEADER_LINKS } from '../data/navigation'
import { HeaderNav } from './HeaderNav'
import { MenuTapIcon } from './MenuTapIcon'
import { MobileMenu } from './MobileMenu'
import { ThemeToggle } from './ThemeToggle'
import { UrgentToggle } from './UrgentToggle'
import { ScrollProgress } from './ScrollProgress'
import { SoundToggle } from './SoundToggle'
import { useActiveSection } from './useActiveSection'

const SECTION_IDS = HEADER_LINKS.map((l) => l.hash)

/**
 * The site header. Over the top of the page it's a clear, full-width bar; once you scroll it
 * gathers into a frosted capsule that floats below the edge and stays there. A brass hairline
 * in the capsule tracks your progress. Keeps its 5rem in the flow, which the hero tucks under.
 */
export function SiteHeader() {
  const home = useLocation().pathname === '/'
  const scrolled = useScrolled()
  const active = useActiveSection(SECTION_IDS, home)
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  const condensed = scrolled && !open
  const onDark = open || (home && !scrolled)

  return (
    <>
      {/* Over dark ground (the hero, the open menu) it keeps the original palette, so dark mode can't darken its text */}
      <header className={`sticky top-0 z-40 h-20 ${onDark ? 'tone-fixed' : ''}`}>
        <div
          className={`relative mx-auto flex items-center gap-4 transition-all xl:gap-6 duration-500 ease-enter ${
            condensed
              ? 'mt-3 h-14 max-w-6xl rounded-full border border-stone/80 bg-bone/85 pr-2 pl-4 sm:pl-6 shadow-[0_12px_32px_-16px_rgb(18_52_59/0.35)] backdrop-blur-md max-xl:mx-3'
              : 'mt-0 h-20 max-w-7xl rounded-none border border-transparent px-4 sm:px-10'
          }`}
        >
          <Link
            to="/"
            onClick={close}
            aria-label="Tidewell, home"
            className={`shrink-0 no-underline transition-colors duration-300 ${onDark ? 'text-bone' : 'text-deep-tide'}`}
          >
            <Lockup scale={condensed ? 0.42 : 0.48} descriptor={!condensed} descriptorClass="hidden sm:block" shine markClass={onDark ? 'text-brass-light' : 'text-brass'} />
          </Link>

          <div className="ml-auto">
            <HeaderNav onDark={onDark} active={active} />
          </div>

          <div className="ml-auto flex items-center gap-2 sm:gap-3 lg:ml-0">
            <UrgentToggle onDark={onDark} />
            <SoundToggle variant="icon" onDark={onDark} className="max-md:hidden" />
            <ThemeToggle onDark={onDark} />
            <Link
              to={{ pathname: '/', hash: 'book' }}
              onClick={close}
              className={btn(onDark ? 'accent' : 'primary', `${BUTTON.sm} max-lg:hidden`)}
            >
              Book a visit
            </Link>
            <button
              type="button"
              onClick={() => {
                playWhoosh(open ? 'out' : 'in')
                setOpen((v) => !v)
              }}
              data-sound="custom"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={`grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border transition-colors duration-300 lg:hidden ${
                onDark ? 'border-bone/25 text-bone hover:border-bone/60' : 'border-ink/15 text-deep-tide hover:border-deep-tide/50'
              }`}
            >
              <MenuTapIcon open={open} />
            </button>
          </div>

          <ScrollProgress className={`transition-opacity duration-500 ${condensed ? 'opacity-100' : 'opacity-0'}`} />
        </div>
      </header>

      {/* Outside the header, so its backdrop blur and stacking never trap the fixed panel */}
      <AnimatePresence>{open && <MobileMenu onClose={close} />}</AnimatePresence>
    </>
  )
}
