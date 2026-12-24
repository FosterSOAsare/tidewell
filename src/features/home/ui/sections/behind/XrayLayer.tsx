import { motion, useReducedMotion } from 'motion/react'
import { EASE_ENTER } from '@/shared/motion/ease'
import { XRAY_CISTERN, XRAY_LABELS, XRAY_RUNS, XRAY_VALVES, XRAY_VIEWBOX } from '../../../data/behindWall'
import { IMAGES } from '../../../data/images'

const pct = (v: number, of: number) => `${(v / of) * 100}%`

/**
 * The view behind the wall: the same room, dimmed to a blueprint, with the hot, cold and waste
 * runs drawn over it. The runs draw themselves in once `drawn` turns true.
 */
export function XrayLayer({ drawn }: { drawn: boolean }) {
  const photo = IMAGES.bathroomTub
  const reduceMotion = useReducedMotion()
  const { width, height } = XRAY_VIEWBOX

  const draw = (delay: number) => ({
    initial: { pathLength: reduceMotion ? 1 : 0 },
    animate: drawn ? { pathLength: 1 } : undefined,
    transition: { duration: 2.2, ease: EASE_ENTER, delay },
  })

  return (
    <div className="tone-fixed absolute inset-0 bg-ink">
      <img src={photo.src} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-30 grayscale contrast-125" />
      <div aria-hidden className="absolute inset-0 bg-deep-tide/70 mix-blend-multiply" />
      <div aria-hidden className="absolute inset-0 blueprint" />

      <svg viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <filter id="xray-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <motion.rect
          {...XRAY_CISTERN}
          rx="6"
          fill="rgb(143 179 174 / 0.08)"
          stroke="#8fb3ae"
          strokeWidth="2"
          strokeDasharray="10 8"
          initial={{ opacity: reduceMotion ? 1 : 0 }}
          animate={drawn ? { opacity: 1 } : undefined}
          transition={{ duration: 0.8, delay: 0.9 }}
        />
        <g fill="none" strokeLinecap="round" filter="url(#xray-glow)">
          <motion.path d={XRAY_RUNS.waste} stroke="#a9b1b1" strokeOpacity="0.7" strokeWidth="14" {...draw(0.1)} />
          <motion.path d={XRAY_RUNS.cold} stroke="#8fb3ae" strokeWidth="7" {...draw(0.3)} />
          <motion.path d={XRAY_RUNS.hot} stroke="#d2946a" strokeWidth="7" {...draw(0.5)} />
        </g>
        {XRAY_VALVES.map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="9"
            fill="#0f1416"
            stroke="#d9c29a"
            strokeWidth="3"
            initial={{ scale: reduceMotion ? 1 : 0 }}
            animate={drawn ? { scale: 1 } : undefined}
            transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 1.4 + i * 0.06 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
        ))}
      </svg>

      {XRAY_LABELS.map((label, i) => (
        <motion.span
          key={label.text}
          className={`absolute items-center gap-2 rounded-sm bg-ink/75 px-2 py-1 font-mono text-[0.62rem] tracking-wide whitespace-nowrap text-bone/90 backdrop-blur-sm ${
            label.wide ? 'hidden md:flex' : 'hidden sm:flex'
          }`}
          style={{ left: pct(label.x, width), top: pct(label.y, height) }}
          initial={{ opacity: reduceMotion ? 1 : 0, y: 6 }}
          animate={drawn ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: EASE_ENTER, delay: 1.8 + i * 0.1 }}
        >
          <span aria-hidden className="size-1 rounded-full bg-brass-light" />
          {label.text}
        </motion.span>
      ))}
    </div>
  )
}
