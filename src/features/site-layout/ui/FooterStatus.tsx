import { openStatus } from '@/shared/lib/openStatus'
import { useNow } from '@/shared/lib/useNow'

/** Whether the line is staffed right now, under the hours: a pulsing seaglass dot when it is. */
export function FooterStatus() {
  const { open, label } = openStatus(useNow())

  return (
    <p className="mt-auto flex items-center gap-2.5 pt-5 font-mono text-[0.72rem] text-bone/80">
      <span aria-hidden className="relative flex size-2">
        {open && <span className="absolute inset-0 animate-ping rounded-full bg-seaglass" />}
        <span className={`relative size-2 rounded-full ${open ? 'bg-seaglass' : 'bg-bone/30'}`} />
      </span>
      {label}
    </p>
  )
}
