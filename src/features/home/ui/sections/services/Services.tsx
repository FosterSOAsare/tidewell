import { lazy, useRef } from 'react'
import { useTransform } from 'motion/react'
import { FadeUp } from '@/shared/motion/FadeUp'
import { SceneSlot } from '@/shared/three/SceneSlot'
import { SERVICES } from '../../../data/services'
import { SectionIntro } from '../../SectionIntro'
import { ProgressTick } from './ProgressTick'
import { ServiceCard } from './ServiceCard'
import { ServicePanel } from './ServicePanel'
import { StepCounter } from './StepCounter'
import { useScrollStep } from './useScrollStep'

const Stage = lazy(() => import('@/shared/three/Stage'))
const TeeFitting = lazy(() => import('@/shared/three/models/TeeFitting'))

const COUNT = SERVICES.length

/**
 * Services. On large screens the row of photo panels pins in place and scrolling opens them
 * one after another, the closed ones folding back in 3D while the brass tee turns alongside.
 * On small screens they become a simple run of photo cards.
 */
export function Services() {
  const track = useRef<HTMLDivElement>(null)
  const { step, goTo, progress } = useScrollStep(track, COUNT)
  const tilt = useTransform(progress, [0, 1], [-0.4, 1.4])

  return (
    <section id="services" aria-labelledby="services-title" className="border-y border-stone bg-paper">
      <div className="mx-auto max-w-7xl px-4 pt-28 sm:px-10 lg:pt-36">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <SectionIntro id="services-title" num="01" label="Services" title="What we’re called for" emphasis={['called']}>
              Six kinds of work, done by the same people who quote it. Choose one to book a visit.
            </SectionIntro>
          </div>
          <p className="hidden justify-self-end font-mono text-[0.7rem] tracking-[0.14em] text-fog uppercase lg:col-span-4 lg:col-start-9 lg:block">
            Scroll to open each ↓
          </p>
        </div>
      </div>

      {/* Large screens: a pinned scene; each stretch of scroll opens the next panel */}
      <div ref={track} className="relative hidden lg:block" style={{ height: `${COUNT * 55 + 100}vh` }}>
        <div className="sticky top-0 flex h-svh flex-col justify-center pt-20 pb-10">
          <FadeUp distance={40} className="mx-auto w-full max-w-7xl px-10">
            <div className="flex items-end gap-12 pb-8">
              <StepCounter step={step} count={COUNT} name={SERVICES[step].name} />
              <ol aria-hidden className="mb-3 flex flex-1 gap-1.5">
                {SERVICES.map((s, i) => (
                  <ProgressTick key={s.name} progress={progress} index={i} count={COUNT} />
                ))}
              </ol>
              <div className="relative -my-10 w-40 shrink-0">
                <SceneSlot className="size-40">
                  {(frames) => (
                    <Stage frames={frames} distance={9}>
                      <TeeFitting progress={tilt} />
                    </Stage>
                  )}
                </SceneSlot>
              </div>
            </div>

            <ul className="flex h-[min(40rem,calc(100svh-15rem))] gap-2 [perspective:1800px]">
              {SERVICES.map((service, i) => (
                <ServicePanel
                  key={service.name}
                  service={service}
                  index={i}
                  offset={i - step}
                  onSelect={() => {
                    if (i !== step) goTo(i)
                  }}
                />
              ))}
            </ul>
          </FadeUp>
        </div>
      </div>

      {/* Small screens: cards */}
      <div className="mx-auto max-w-7xl px-4 pb-28 sm:px-10 lg:hidden">
        <ul className="mt-14 grid gap-12 sm:grid-cols-2 sm:gap-x-8">
          {SERVICES.map((service, i) => (
            <FadeUp key={service.name} as="li" delay={(i % 2) * 0.08} distance={20}>
              <ServiceCard service={service} index={i} />
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  )
}
