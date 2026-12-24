/** The Tidewell mark: a single-line droplet holding a tide line. */
export function Mark({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <path d="M24 5c6.4 8 11.6 15.4 11.6 21.8a11.6 11.6 0 0 1-23.2 0C12.4 20.4 17.6 13 24 5Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16.6 29.2c2.45-2.3 4.95-2.3 7.4 0s4.95 2.3 7.4 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}
