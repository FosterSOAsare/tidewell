import { Mark } from './Mark'
import { ShineMark } from './ShineMark'

/**
 * Mark + wordmark (+ descriptor). `scale` sizes the whole lockup; the mark takes `markClass` for its color.
 * `shine` swaps in the polished mark that catches the light as the page scrolls.
 */
export function Lockup({
  scale = 1,
  descriptor = true,
  markClass = 'text-brass',
  shine = false,
  descriptorClass = '',
}: {
  scale?: number
  descriptor?: boolean
  markClass?: string
  shine?: boolean
  /** Extra classes for the descriptor line, e.g. to hide it on small screens. */
  descriptorClass?: string
}) {
  const MarkShape = shine ? ShineMark : Mark
  return (
    <span className="inline-flex items-center gap-[0.55em] leading-none" style={{ fontSize: `${scale}rem` }} aria-label="Tidewell, Master Plumbers">
      <MarkShape size={44 * scale} className={`shrink-0 ${markClass}`} />
      <span className="grid gap-[0.5em]">
        <span className="font-display text-[2.1em] leading-[0.9] tracking-[-0.025em]">Tidewell</span>
        {descriptor && <span className={`text-[0.52em] font-medium tracking-[0.26em] uppercase opacity-60 ${descriptorClass}`}>Master Plumbers · Est. 2009</span>}
      </span>
    </span>
  )
}
