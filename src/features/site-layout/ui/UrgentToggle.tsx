import { playAlert } from '@/shared/lib/sounds'
import { useUrgent } from '@/shared/lib/useUrgent'

/**
 * The urgent button: a drop with an exclamation mark, drawn in one line like the mark.
 * Opens the emergency sheet and turns the page's accents signal red; filled while it's on.
 */
export function UrgentToggle({ onDark, className = '' }: { onDark: boolean; className?: string }) {
  const [urgent, setUrgent] = useUrgent()

  return (
    <button
      type="button"
      onClick={() => {
        if (!urgent) playAlert(true)
        setUrgent(!urgent)
      }}
      data-sound="custom"
      aria-pressed={urgent}
      aria-controls="urgent-sheet"
      aria-label={urgent ? 'Close urgent help' : 'Urgent help: a leak or no water'}
      title="Urgent help"
      className={`relative grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border transition-colors duration-300 ${
        urgent
          ? 'border-signal bg-signal text-bone'
          : onDark
            ? 'border-bone/25 text-[#e9a088] hover:border-signal'
            : 'border-ink/15 text-signal hover:border-signal'
      } ${className}`}
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 2.75c3.4 4.25 6.2 8.2 6.2 11.6a6.2 6.2 0 0 1-12.4 0c0-3.4 2.8-7.35 6.2-11.6Z" />
        <path d="M12 9.5v4.2" />
        <circle cx="12" cy="16.9" r="0.4" fill="currentColor" />
      </svg>
      {!urgent && <span aria-hidden className="absolute top-1 right-1 size-1.5 animate-pulse-signal rounded-full bg-signal" />}
    </button>
  )
}
