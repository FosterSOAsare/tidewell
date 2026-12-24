import { openStatus } from '@/shared/lib/openStatus'
import { useNow } from '@/shared/lib/useNow'

/** A live line under the phone number: a pulsing seaglass dot when the office is open. */
export function OpenStatus() {
  const { open, label } = openStatus(useNow())

  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.75rem] tracking-wide">
      <span className="flex items-center gap-2.5 text-deep-tide">
        <span aria-hidden className="relative flex size-2">
          {open && <span className="absolute inset-0 animate-ping rounded-full bg-seaglass" />}
          <span className={`relative size-2 rounded-full ${open ? 'bg-seaglass' : 'bg-fog'}`} />
        </span>
        {label}
      </span>
      <span className="text-slate">Emergencies answered any hour</span>
    </p>
  )
}
