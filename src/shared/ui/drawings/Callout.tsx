/** A numbered callout bubble with a leader line to a point on the drawing. */
export function Callout({ n, at, to }: { n: number; at: [number, number]; to: [number, number] }) {
  return (
    <g>
      <line x1={at[0]} y1={at[1]} x2={to[0]} y2={to[1]} stroke="var(--color-brass)" strokeWidth="0.75" />
      <circle cx={to[0]} cy={to[1]} r="1.6" fill="var(--color-brass)" stroke="none" />
      <circle cx={at[0]} cy={at[1]} r="9" fill="var(--color-paper)" stroke="var(--color-brass)" strokeWidth="0.9" />
      <text x={at[0]} y={at[1] + 3.2} textAnchor="middle" className="font-mono" fontSize="9" fill="var(--color-brass)" stroke="none">
        {n}
      </text>
    </g>
  )
}
