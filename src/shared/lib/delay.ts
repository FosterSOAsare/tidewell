import type { CSSProperties } from 'react'

/** Inline style for a staggered entrance: sets `--d`, read by `[data-reveal]` and other entrance styles. */
export const delay = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties
