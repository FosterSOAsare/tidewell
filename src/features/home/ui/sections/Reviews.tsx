import { lazy } from 'react'
import { FadeUp } from '@/shared/motion/FadeUp'
import { WordsReveal } from '@/shared/motion/WordsReveal'
import { SceneSlot } from '@/shared/three/SceneSlot'
import { REVIEWS } from '../../data/reviews'

const Stage = lazy(() => import('@/shared/three/Stage'))
const WaterDrops = lazy(() => import('@/shared/three/models/WaterDrops'))

/** One large pull quote, rising word by word beside three drops of water, and two smaller ones. Sample copy, labelled as such. */
export function Reviews() {
  const [lead, ...rest] = REVIEWS

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="relative overflow-hidden border-t border-stone">
      <SceneSlot className="absolute top-16 -right-24 hidden h-[34rem] w-[30rem] lg:block xl:right-[max(0rem,calc((100vw-80rem)/2-4rem))]">
        {(frames) => (
          <Stage frames={frames} distance={7}>
            <WaterDrops />
          </Stage>
        )}
      </SceneSlot>

      <div className="relative mx-auto max-w-7xl px-4 py-28 sm:px-10 lg:py-36">
        <FadeUp className="flex flex-wrap items-baseline justify-between gap-4" distance={12}>
          <h2 id="reviews-title" className="flex items-baseline gap-3 eyebrow text-slate">
            <span className="font-mono font-normal text-brass">08</span>
            In their words
          </h2>
          <p className="font-mono text-[0.7rem] tracking-wide text-fog">Sample reviews · layout only</p>
        </FadeUp>

        <figure className="mt-14 max-w-4xl">
          <blockquote className="font-display text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.12] font-light tracking-[-0.025em] text-deep-tide">
            <WordsReveal text={`“${lead.quote}”`} stagger={0.025} />
          </blockquote>
          <FadeUp as="p" delay={0.6} distance={12} className="mt-8 text-[0.92rem] text-slate">
            <span className="text-ink">{lead.name}</span> · {lead.detail}
          </FadeUp>
        </figure>

        <div className="mt-20 grid gap-12 border-t border-stone pt-12 md:grid-cols-2 md:gap-16">
          {rest.map((r, i) => (
            <FadeUp key={r.detail} as="figure" delay={0.1 * (i + 1)}>
              <blockquote className="font-display text-2xl leading-snug font-light text-ink italic">“{r.quote}”</blockquote>
              <figcaption className="mt-5 text-[0.88rem] text-slate">
                <span className="text-ink">{r.name}</span> · {r.detail}
              </figcaption>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
