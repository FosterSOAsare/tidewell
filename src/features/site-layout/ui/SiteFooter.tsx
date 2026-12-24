import { Link } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import { COMPANY } from '@/shared/config/company'
import { EASE_ENTER, VIEWPORT } from '@/shared/motion/ease'
import { FadeUp } from '@/shared/motion/FadeUp'
import { WordsReveal } from '@/shared/motion/WordsReveal'
import { BUTTON, btn } from '@/shared/styles/recipes'
import { Lockup } from '@/shared/ui/Lockup'
import { FOOTER_COLUMNS } from '../data/navigation'
import { FooterCell } from './FooterCell'
import { FooterStatus } from './FooterStatus'
import { SoundToggle } from './SoundToggle'

const linkClass = 'group inline-flex items-center gap-2 text-[0.92rem] text-bone/70 no-underline transition-colors duration-200 hover:text-bone'

/**
 * The footer, laid out like the title block in the corner of a drawing: a closing line set large,
 * then a grid of hairline cells for the links, hours, contact and particulars, with a cell
 * that takes you back to the top. The grid draws itself downward as it comes into view.
 */
export function SiteFooter() {
  const reduceMotion = useReducedMotion()
  const toTop = () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })

  return (
    <footer className="tone-fixed night-surface bg-deep-tide text-bone">
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-10 sm:px-10 lg:pt-32">
        {/* Closing line */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <p className="font-display text-[clamp(3.2rem,8vw,7.5rem)] leading-[0.92] font-light tracking-[-0.045em] lg:col-span-8">
            <WordsReveal text="Water, well kept." emphasis={['well', 'kept.']} emphasisClass="text-brass-light italic" />
          </p>
          <FadeUp delay={0.3} className="lg:col-span-4 lg:pb-3">
            <p className="max-w-xs leading-relaxed text-bone/65">
              Licensed master plumbers, serving {COMPANY.area} since {COMPANY.founded}.
            </p>
            <Link to={{ pathname: '/', hash: 'book' }} className={btn('accent', `${BUTTON.lg} mt-7`)}>
              Book a visit <span aria-hidden>→</span>
            </Link>
          </FadeUp>
        </div>

        {/* Title block */}
        <motion.div
          className="mt-20 grid grid-cols-2 gap-px border border-bone/15 bg-bone/15 lg:grid-cols-12"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          viewport={VIEWPORT}
          transition={{ duration: 1.4, ease: EASE_ENTER }}
        >
          {FOOTER_COLUMNS.map((column, c) => (
            <FooterCell key={column.title} label={column.title} index={c} className="lg:col-span-3">
              <ul className="grid gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to ?? { pathname: '/', search: link.search, hash: link.hash }} className={linkClass}>
                      <span aria-hidden className="h-px w-0 bg-brass-light transition-all duration-300 ease-enter group-hover:w-3" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterCell>
          ))}

          <FooterCell label="Hours" index={2} className="col-span-2 md:col-span-1 lg:col-span-3">
            <dl className="grid gap-2 text-[0.85rem]">
              {COMPANY.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-b border-bone/10 pb-2">
                  <dt className="text-bone/55">{h.days}</dt>
                  <dd className="font-mono text-[0.76rem] text-bone/85">{h.time}</dd>
                </div>
              ))}
            </dl>
            <FooterStatus />
          </FooterCell>

          <FooterCell label="Call or write" index={3} className="col-span-2 md:col-span-1 lg:col-span-3">
            <a href={COMPANY.phoneHref} className="font-display text-[1.6rem] leading-none font-light tracking-[-0.02em] whitespace-nowrap text-bone no-underline hover:text-brass-light sm:text-[1.75rem]">
              {COMPANY.phone}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="mt-3 text-[0.92rem] break-all text-bone/70 underline decoration-bone/25 underline-offset-4 hover:text-bone hover:decoration-brass-light">
              {COMPANY.email}
            </a>
            <p className="mt-auto pt-5 text-[0.82rem] leading-relaxed text-bone/50">A plumber answers, not a dispatcher.</p>
          </FooterCell>

          {/* Particulars */}
          <FooterCell label="Drawn by" index={4} className="col-span-2 lg:col-span-4">
            <Lockup scale={0.6} markClass="text-brass-light" />
          </FooterCell>
          <FooterCell label="Established" index={5} className="lg:col-span-2">
            <span className="font-display text-[2rem] leading-none font-light tabular-nums">{COMPANY.founded}</span>
          </FooterCell>
          <FooterCell label="Licence" index={6} className="lg:col-span-2">
            <span className="font-mono text-[0.9rem]">{COMPANY.license}</span>
            <span className="mt-2 text-[0.8rem] text-bone/50">Bonded and insured</span>
          </FooterCell>
          <FooterCell label="Sheet" index={7} className="lg:col-span-2">
            <span className="font-mono text-[0.9rem]">11 of 11</span>
            <span className="mt-2 text-[0.8rem] text-bone/50">The end of the page</span>
          </FooterCell>

          <button
            type="button"
            onClick={toTop}
            className="group flex cursor-pointer flex-col justify-between bg-deep-tide p-4 text-left transition-colors duration-300 hover:bg-tide/40 sm:p-7 lg:col-span-2"
          >
            <span className="font-mono text-[0.64rem] tracking-[0.16em] text-bone/45 uppercase">Return</span>
            <span className="mt-5 flex items-end justify-between gap-3">
              <span className="text-[0.92rem] text-bone/80 group-hover:text-bone">Back to the top</span>
              <span aria-hidden className="text-2xl leading-none text-brass-light transition-transform duration-500 ease-enter group-hover:-translate-y-1.5">
                ↑
              </span>
            </span>
          </button>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[0.68rem] tracking-wide text-bone/45">
          <span>
            © {new Date().getFullYear()} {COMPANY.name} {COMPANY.descriptor}. All rights reserved.
          </span>
          <SoundToggle className="text-bone/45 hover:text-brass-light" />
        </div>
      </div>
    </footer>
  )
}
