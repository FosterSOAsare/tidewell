import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { playTick } from '@/shared/lib/sounds'
import { IMAGES } from '../../../data/images'
import { XrayLayer } from './XrayLayer'

const START = 58

/**
 * The finished bathroom with its X-ray laid over the right-hand side. Drag (or use the arrow keys)
 * to move the divide. The first time it comes into view, it sweeps across once to show what it does.
 */
export function WallSlider() {
  const photo = IMAGES.bathroomTub
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.45 })
  const reduceMotion = useReducedMotion()
  const position = useMotionValue(START)
  const [value, setValue] = useState(START)
  const touched = useRef(false)

  const clipPath = useTransform(position, (v) => `inset(0% 0% 0% ${v}%)`)
  const left = useTransform(position, (v) => `${v}%`)

  // A one-time hint: sweep left to reveal most of the pipework, then settle back.
  useEffect(() => {
    if (!inView || reduceMotion || touched.current) return
    const controls = animate(position, [START, 22, START], { duration: 2.8, ease: [0.45, 0, 0.2, 1], delay: 0.6 })
    return () => controls.stop()
  }, [inView, reduceMotion, position])

  const onInput = (v: number) => {
    playTick()
    touched.current = true
    position.stop()
    position.set(v)
    setValue(v)
  }

  return (
    <div ref={ref} className="tone-fixed relative aspect-[1600/1067] w-full overflow-hidden rounded-sm bg-stone select-none">
      <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" className="absolute inset-0 size-full object-cover" />

      <motion.div className="absolute inset-0" style={{ clipPath }}>
        <XrayLayer drawn={inView} />
      </motion.div>

      {/* Corner tags */}
      <span className="absolute top-3 left-3 rounded-full bg-paper/85 px-3 py-1 font-mono text-[0.62rem] tracking-[0.14em] text-ink uppercase backdrop-blur-sm sm:top-5 sm:left-5">
        Finished
      </span>
      <span className="tone-fixed absolute top-3 right-3 rounded-full bg-ink/75 px-3 py-1 font-mono text-[0.62rem] tracking-[0.14em] text-brass-light uppercase backdrop-blur-sm sm:top-5 sm:right-5">
        Behind the wall
      </span>

      {/* The divide and its handle */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-bone" style={{ left }}>
        <span className="tone-fixed absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-bone/70 bg-ink/60 text-bone shadow-lg backdrop-blur-md">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      </motion.div>

      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={value}
        onChange={(e) => onInput(Number(e.target.value))}
        aria-label="Reveal what’s behind the wall"
        aria-valuetext={`${Math.round(100 - value)}% shown behind the wall`}
        className="absolute inset-0 size-full cursor-ew-resize opacity-0"
      />
    </div>
  )
}
