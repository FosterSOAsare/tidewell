/** Four hairline corner marks, like the registration ticks on a printed plate. */
export function CornerTicks() {
  const base = 'absolute size-5 border-brass-light/70'
  return (
    <div aria-hidden className="pointer-events-none absolute inset-5 sm:inset-7">
      <span className={`${base} top-0 left-0 border-t border-l`} />
      <span className={`${base} top-0 right-0 border-t border-r`} />
      <span className={`${base} bottom-0 left-0 border-b border-l`} />
      <span className={`${base} right-0 bottom-0 border-r border-b`} />
    </div>
  )
}
