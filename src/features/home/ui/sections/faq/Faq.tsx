import { lazy, useState } from 'react'
import { COMPANY } from '@/shared/config/company'
import { FadeUp } from '@/shared/motion/FadeUp'
import { SceneSlot } from '@/shared/three/SceneSlot'
import { FAQ } from '../../../data/faq'
import { SectionIntro } from '../../SectionIntro'
import { FaqItem } from './FaqItem'

const Stage = lazy(() => import('@/shared/three/Stage'))
const CrossFitting = lazy(() => import('@/shared/three/models/CrossFitting'))

/** Questions that open one at a time. A brass cross turns a quarter each time one opens, like a valve. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(null)
  const [turns, setTurns] = useState(0)

  const toggle = (i: number) => {
    if (open !== i) setTurns((t) => t + 1)
    setOpen(open === i ? null : i)
  }

  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-7xl px-4 py-28 sm:px-10 lg:py-36">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionIntro id="faq-title" num="09" label="Questions" title="Asked often" emphasis={['often']} />
            <FadeUp as="p" delay={0.3} className="mt-7 max-w-xs leading-relaxed text-slate">
              Something we haven’t covered? Write to{' '}
              <a href={`mailto:${COMPANY.email}`} className="text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-brass">
                {COMPANY.email}
              </a>
              .
            </FadeUp>
            <SceneSlot className="mt-8 hidden size-60 -translate-x-8 lg:block">
              {(frames) => (
                <Stage frames={frames} distance={8}>
                  <CrossFitting turns={turns} />
                </Stage>
              )}
            </SceneSlot>
          </div>
        </div>

        <div className="border-t border-stone lg:col-span-7 lg:col-start-6">
          {FAQ.map((item, i) => (
            <FadeUp key={item.q} delay={i * 0.05} distance={16}>
              <FaqItem question={item.q} answer={item.a} open={open === i} onToggle={() => toggle(i)} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
