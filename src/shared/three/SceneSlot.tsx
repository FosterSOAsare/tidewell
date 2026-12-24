import { Suspense, useRef, type ReactNode } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

export type FrameMode = 'always' | 'never' | 'demand'

/**
 * A box that hosts a lazy 3D scene. It mounts the scene once the box comes near the viewport,
 * runs frames only while it's visible, and with reduced motion renders a single still frame.
 * Lives in the main bundle; the scene itself (and three.js) load on demand.
 */
export function SceneSlot({ className = '', children }: { className?: string; children: (frames: FrameMode) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const near = useInView(ref, { once: true, margin: '400px 0px' })
  const visible = useInView(ref)
  const reduceMotion = useReducedMotion()
  const frames: FrameMode = reduceMotion ? 'demand' : visible ? 'always' : 'never'

  return (
    <div ref={ref} aria-hidden className={`pointer-events-none ${className}`}>
      {near && <Suspense fallback={null}>{children(frames)}</Suspense>}
    </div>
  )
}
