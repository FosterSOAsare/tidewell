import { lazy, useRef, useState } from 'react'
import { useScroll } from 'motion/react'
import { FadeUp } from '@/shared/motion/FadeUp'
import { SceneSlot } from '@/shared/three/SceneSlot'
import { PROCESS } from '../../../data/process'
import { SectionIntro } from '../../SectionIntro'
import { ProcessPhotos } from './ProcessPhotos'
import { ProcessPipe } from './ProcessPipe'
import { ProcessStepItem } from './ProcessStepItem'

const Stage = lazy(() => import('@/shared/three/Stage'))
const PipeRun = lazy(() => import('@/shared/three/models/PipeRun'))

/**
 * What a visit looks like. The four steps run down a copper supply line that fills as you read;
 * beside them a pinned photograph changes to each step, over a 3D copper run that lays itself out.
 */
export function Process() {
  const line = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)

  // 0 when the line's top reaches the middle of the screen, 1 when its end does.
  const { scrollYProgress } = useScroll({ target: line, offset: ['start center', 'end center'] })

  const pipeRun = (className: string) => (
    <SceneSlot className={className}>
      {(frames) => (
        <Stage frames={frames} fov={22}>
          <PipeRun progress={scrollYProgress} />
        </Stage>
      )}
    </SceneSlot>
  )

  return (
    <section id="process" aria-labelledby="process-title" className="overflow-x-clip bg-linen">
      <div className="mx-auto max-w-7xl px-4 py-28 sm:px-10 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <SectionIntro id="process-title" num="04" label="How we work" title="A visit, start to finish" emphasis={['finish']} />
          </div>
          <FadeUp delay={0.2} as="p" className="max-w-md text-lg leading-relaxed text-slate lg:col-span-5">
            The same four things happen on every job, whether it’s a washer or a whole house.
          </FadeUp>
        </div>

        {pipeRun('-mx-4 mt-10 h-32 sm:-mx-10 lg:hidden')}

        <div className="mt-10 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Pinned beside the steps on large screens */}
          <div className="sticky top-28 hidden self-start lg:col-span-5 lg:block">
            <FadeUp distance={40}>
              <ProcessPhotos steps={PROCESS} active={active} />
              {pipeRun('-mx-10 mt-4 h-28')}
            </FadeUp>
          </div>

          <ol ref={line} className="relative lg:col-span-6 lg:col-start-7">
            <ProcessPipe progress={scrollYProgress} />
            {PROCESS.map((step, i) => (
              <ProcessStepItem
                key={step.title}
                step={step}
                index={i}
                active={i === active}
                reached={i <= active}
                onReach={() => setActive(i)}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
