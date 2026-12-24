import { Suspense, lazy, useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { delay } from '@/shared/lib/delay'
import { useColorMode } from '@/shared/lib/useColorMode'
import { STATEMENT } from '../../../data/statement'
import { usePointerSpring } from '../../../lib/usePointerSpring'
import type { WaterPalette } from '../../water/WaterSurface'
import { ScrollWords } from './ScrollWords'
import { StatementPhoto } from './StatementPhoto'

const WaterCanvas = lazy(() => import('../../water/WaterCanvas'))

/** A light pool in Bone: rings show as soft shading, with a hint of Seaglass at grazing angles. */
const LIGHT_WATER: WaterPalette = { base: '#f7f4ee', sheen: '#8fb3ae', glint: '#d9c29a', shade: [0.8, 0.22] }
/** The same pool at night, for dark mode. */
const NIGHT_WATER: WaterPalette = { base: '#10171a', sheen: '#8fb3ae', glint: '#d9c29a', shade: [0.86, 0.18] }

/**
 * A short point of view, set large, beside a quiet photograph. Behind it, a 3D pool:
 * a drop lands as the section comes into view, and the pointer stirs the surface.
 * Scrolling opens the photograph, fills the statement in word by word and draws the brass rule.
 */
export function Statement() {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const [mode] = useColorMode()
  const inView = useInView(ref)
  const arrived = useInView(ref, { once: true, amount: 0.35 })
  const pointer = usePointerSpring(ref)
  const { photo } = STATEMENT

  // Reading progress through the statement: 0 as it rises into view, 1 by the middle of the screen.
  const copy = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress: reading } = useScroll({ target: copy, offset: ['start 85%', 'end 50%'] })
  const rule = useTransform(reading, [0, 0.3], [0, 1])

  // The drop lands the first time the section is properly in view.
  const impactAt = useRef<number | null>(null)
  useEffect(() => {
    if (arrived && impactAt.current === null) impactAt.current = performance.now() / 1000
  }, [arrived])

  return (
    <section ref={ref} aria-labelledby="statement-title" className="relative isolate overflow-hidden">
      {!reduceMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_78%,transparent)]"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1.6 }}
        >
          <Suspense fallback={null}>
            <WaterCanvas key={mode} palette={mode === 'dark' ? NIGHT_WATER : LIGHT_WATER} pointer={pointer} impactAt={impactAt} active={inView} />
          </Suspense>
        </motion.div>
      )}

      <div className="mx-auto grid max-w-7xl gap-14 px-4 py-32 sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-44">
        <figure data-reveal className="max-w-md lg:col-span-5 lg:max-w-none">
          {reduceMotion ? (
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-sm object-cover shadow-raised"
            />
          ) : (
            <StatementPhoto photo={photo} />
          )}
          <figcaption className="mt-4 flex items-baseline justify-between gap-6 border-t border-stone pt-3 font-mono text-[0.7rem] tracking-wide text-slate">
            <span>{photo.caption}</span>
            <span className="text-fog">{photo.plate}</span>
          </figcaption>
        </figure>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="statement-title" data-reveal className="flex items-center gap-4 eyebrow text-slate">
            <motion.span aria-hidden style={reduceMotion ? undefined : { scaleX: rule }} className="h-px w-10 origin-left bg-brass" />
            {STATEMENT.label}
          </h2>

          <p
            ref={copy}
            data-reveal
            style={delay(0.1)}
            className="mt-10 font-display text-[clamp(1.9rem,3.3vw,2.9rem)] leading-[1.18] font-light tracking-[-0.02em] text-ink text-pretty"
          >
            {reduceMotion ? (
              <>
                {STATEMENT.text} <span className="text-slate">{STATEMENT.aside}</span>
              </>
            ) : (
              <>
                <ScrollWords text={STATEMENT.text} progress={reading} from={0} to={0.72} />
                <span className="text-slate">
                  <ScrollWords text={STATEMENT.aside} progress={reading} from={0.72} to={1} />
                </span>
              </>
            )}
          </p>

          <div
            data-reveal
            style={delay(0.2)}
            className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-stone pt-6"
          >
            <span className="font-mono text-[0.72rem] tracking-wide text-brass">{STATEMENT.footnote}</span>
            <Link to={{ hash: 'process' }} className="group inline-flex items-center gap-3 text-[0.92rem] text-ink no-underline">
              <span className="underline decoration-brass/50 underline-offset-[6px] transition-colors group-hover:decoration-brass">
                How we work
              </span>
              <span aria-hidden className="text-brass transition-transform duration-300 ease-standard group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
