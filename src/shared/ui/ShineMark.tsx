import { useId, useRef } from 'react'
import { useMotionValueEvent, useScroll } from 'motion/react'

/**
 * The mark in polished brass: a bright highlight slides along its line as the page scrolls,
 * the way a brass fitting catches the light when you walk past it.
 */
export function ShineMark({ size = 40, className = '' }: { size?: number; className?: string }) {
  const id = `shine-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const gradient = useRef<SVGLinearGradientElement>(null)
  const { scrollY } = useScroll()

  // One sweep across the mark every 900px of scroll.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const x = ((y % 900) / 900) * 96 - 36
    gradient.current?.setAttribute('gradientTransform', `translate(${x.toFixed(2)} 0)`)
  })

  const stroke = `url(#${id})`

  return (
    <svg className={className} width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient ref={gradient} id={id} gradientUnits="userSpaceOnUse" x1="-12" y1="0" x2="12" y2="48" gradientTransform="translate(-36 0)">
          <stop offset="0" stopColor="currentColor" />
          <stop offset="0.5" stopColor="#fff6dc" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
      </defs>
      <g fill="none" strokeWidth="1.6">
        <path d="M24 5c6.4 8 11.6 15.4 11.6 21.8a11.6 11.6 0 0 1-23.2 0C12.4 20.4 17.6 13 24 5Z" stroke="currentColor" />
        <path d="M24 5c6.4 8 11.6 15.4 11.6 21.8a11.6 11.6 0 0 1-23.2 0C12.4 20.4 17.6 13 24 5Z" stroke={stroke} />
        <path d="M16.6 29.2c2.45-2.3 4.95-2.3 7.4 0s4.95 2.3 7.4 0" stroke={stroke} strokeLinecap="round" />
      </g>
    </svg>
  )
}
