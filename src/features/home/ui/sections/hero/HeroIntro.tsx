import { Link } from 'react-router'
import { COMPANY } from '@/shared/config/company'
import { BUTTON, btn } from '@/shared/styles/recipes'
import { Rise } from './Rise'

/** The short introduction and the two ways to get in touch. */
export function HeroIntro({ show, className = '' }: { show: boolean; className?: string }) {
  return (
    <Rise show={show} delay={1.05} className={`grid content-end gap-8 ${className}`}>
      <p className="max-w-[23rem] text-[1.05rem] leading-relaxed text-bone/72">
        Licensed master plumbers for repairs, re-pipes and fixtures. A written price before we open a toolbag, and work
        that’s still sound in twenty years.
      </p>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
        <Link to={{ hash: 'book' }} className={btn('accent', `${BUTTON.lg} focus-visible:ring-offset-deep-tide`)}>
          Book a visit
        </Link>
        <a href={COMPANY.phoneHref} className="group text-[0.92rem] text-bone/60 no-underline">
          or call{' '}
          <span className="font-mono text-bone underline decoration-brass-light/50 underline-offset-[6px] transition-colors group-hover:decoration-brass-light">
            {COMPANY.phone}
          </span>
        </a>
      </div>
    </Rise>
  )
}
