import { useEffect, type RefObject } from 'react'
import { useMotionValue, useSpring } from 'motion/react'

const SPRING = { stiffness: 60, damping: 18, mass: 0.6 }

/**
 * Pointer position over an element as two springy motion values, each -1 → 1 (0 at the centre).
 * Stays at 0 on touch screens.
 */
export function usePointerSpring(ref: RefObject<HTMLElement | null>) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, SPRING)
  const y = useSpring(rawY, SPRING)

  useEffect(() => {
    const el = ref.current
    if (!el || !matchMedia('(pointer: fine)').matches) return

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      rawX.set(((e.clientX - r.left) / r.width) * 2 - 1)
      rawY.set(((e.clientY - r.top) / r.height) * 2 - 1)
    }
    const onLeave = () => {
      rawX.set(0)
      rawY.set(0)
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [ref, rawX, rawY])

  return { x, y }
}
