import { useId, type ReactNode } from 'react'

/*
 * Technical line drawings: Tidewell's illustration style.
 * Hairline outlines in Deep Tide, dimensions in Brass, notes in mono.
 * Shapes are drawn in `currentColor`; set the color on the parent.
 */

/** The SVG canvas every drawing sits on. Passes its arrowhead marker id to the children. */
export function Frame({ viewBox, title, children }: { viewBox: string; title: string; children: (arrow: string) => ReactNode }) {
  const id = useId().replace(/:/g, '')
  const arrow = `arrow-${id}`
  return (
    <svg viewBox={viewBox} role="img" aria-label={title} className="h-auto w-full">
      <defs>
        <marker id={arrow} viewBox="0 0 8 8" refX="7.5" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 1 7.5 4 0 7" fill="none" stroke="var(--color-brass)" strokeWidth="1" />
        </marker>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" strokeLinecap="round">
        {children(`url(#${arrow})`)}
      </g>
    </svg>
  )
}
