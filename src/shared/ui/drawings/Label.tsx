import type { ReactNode } from 'react'

/** A mono annotation on a drawing (dimensions, notes, figure titles). */
export function Label({ x, y, children, anchor = 'start', rotate }: { x: number; y: number; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; rotate?: number }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
      className="font-mono"
      fontSize="8.5"
      letterSpacing="0.06em"
      fill="var(--color-slate)"
      stroke="none"
    >
      {children}
    </text>
  )
}
