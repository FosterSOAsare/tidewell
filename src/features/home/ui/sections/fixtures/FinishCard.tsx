import { lazy } from 'react'
import { motion } from 'motion/react'
import { EASE_ENTER } from '@/shared/motion/ease'
import { SceneSlot } from '@/shared/three/SceneSlot'
import type { Finish } from '../../../data/fixtures'
import { FinishDetails } from './FinishDetails'
import { glowFor } from './glow'

const Stage = lazy(() => import('@/shared/three/Stage'))
const FinishLever = lazy(() => import('@/shared/three/models/FinishLever'))

/**
 * A frosted card for the chosen finish. The lever handle, re-plated in that finish,
 * stands up out of its top edge as a specimen; a hairline in the metal runs along the top.
 */
export function FinishCard({ finish, index, count }: { finish: Finish; index: number; count: number }) {
  return (
    <div className="relative rounded-sm border border-bone/10 bg-ink/60 p-4 backdrop-blur-md sm:p-8">
      <motion.span
        aria-hidden
        className="absolute inset-x-8 -top-px h-px"
        initial={false}
        animate={{ backgroundColor: glowFor(finish.metal) }}
        transition={{ duration: 0.3, ease: EASE_ENTER }}
      />

      <SceneSlot className="absolute -top-24 right-2 size-36">
        {(frames) => (
          <Stage frames={frames} distance={7}>
            <FinishLever finish={finish.metal} />
          </Stage>
        )}
      </SceneSlot>

      <FinishDetails finish={finish} index={index} count={count} />
    </div>
  )
}
