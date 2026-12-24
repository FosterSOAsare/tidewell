import { COMPANY } from '@/shared/config/company'
import { Rise } from './Rise'

/**
 * Small facts about the firm. On phones they sit as a three-across strip between hairlines;
 * on large screens they stack as a compact two-column list in the hero's top-right corner.
 */
export function HeroDetails({ show, className = '' }: { show: boolean; className?: string }) {
  const pair = 'flex flex-col gap-1.5 lg:contents'

  return (
    <Rise show={show} delay={0.9} className={className}>
      <dl className="grid grid-cols-3 gap-x-4 border-y border-bone/10 py-3.5 font-mono text-[0.62rem] tracking-[0.14em] uppercase sm:text-[0.68rem] lg:w-max lg:grid-cols-[auto_auto] lg:gap-x-8 lg:gap-y-2 lg:border-0 lg:py-0">
        <div className={pair}>
          <dt className="text-fog">Est.</dt>
          <dd className="text-bone/85">{COMPANY.founded}</dd>
        </div>
        <div className={pair}>
          <dt className="text-fog">Licence</dt>
          <dd className="text-bone/85">{COMPANY.license.replace('Lic. ', '')}</dd>
        </div>
        <div className={pair}>
          <dt className="text-fog">Emergencies</dt>
          <dd className="flex items-center gap-2 text-bone/85">
            <span aria-hidden className="size-1.5 animate-pulse-signal rounded-full bg-signal" />
            Any hour
          </dd>
        </div>
      </dl>
    </Rise>
  )
}
