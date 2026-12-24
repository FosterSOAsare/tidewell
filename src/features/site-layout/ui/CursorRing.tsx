import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { usePointerFine } from './usePointerFine'

const INTERACTIVE = 'a, button, [role="button"], input, label, select, summary, [data-cursor]'

/**
 * A small brass ring that trails the pointer on desktop. It swells over anything you can click,
 * and fills softly over photographs. The native cursor stays; this only keeps it company.
 */
export function CursorRing() {
  const fine = usePointerFine()
  const reduceMotion = useReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 520, damping: 40, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 520, damping: 40, mass: 0.6 })
  const [state, setState] = useState<'idle' | 'link' | 'photo' | 'hidden'>('hidden')

  useEffect(() => {
    if (!fine || reduceMotion) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const target = e.target as Element | null
      setState(target?.closest(INTERACTIVE) ? 'link' : target?.closest('img, canvas') ? 'photo' : 'idle')
    }
    const leave = () => setState('hidden')
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [fine, reduceMotion, x, y])

  if (!fine || reduceMotion) return null

  return (
    <motion.div
      aria-hidden
      className="cursor-ring pointer-events-none fixed top-0 left-0 z-[90] -mt-4 -ml-4 size-8 rounded-full border border-brass"
      style={{ x: sx, y: sy }}
      animate={{
        scale: state === 'link' ? 1.6 : state === 'photo' ? 2.2 : state === 'hidden' ? 0 : 1,
        backgroundColor: state === 'photo' ? 'rgba(217, 194, 154, 0.16)' : 'rgba(217, 194, 154, 0)',
        opacity: state === 'hidden' ? 0 : 1,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    />
  )
}
