import { useEffect } from 'react'
import { playDrip, playPlop, unlockAudio } from '@/shared/lib/sounds'
import { useSoundOn } from '@/shared/lib/useSoundOn'

const TARGET = 'a, button, [role="button"], summary'

/**
 * Site-wide interface sounds. Wakes the audio on the first click or key press (browsers require it),
 * then, while sound is on: a soft drip as the mouse arrives on a link or button, and a "plop" on clicks.
 * Controls marked data-sound="custom" play their own sound instead. Renders nothing.
 */
export function UiSounds() {
  const [on] = useSoundOn()

  useEffect(() => {
    const wake = () => unlockAudio()
    window.addEventListener('pointerdown', wake, { once: true })
    window.addEventListener('keydown', wake, { once: true })
    return () => {
      window.removeEventListener('pointerdown', wake)
      window.removeEventListener('keydown', wake)
    }
  }, [])

  useEffect(() => {
    if (!on) return
    let current: Element | null = null
    let last = 0

    const over = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const target = (e.target as Element | null)?.closest(TARGET) ?? null
      if (target === current) return
      current = target
      const now = performance.now()
      if (target && now - last > 70) {
        last = now
        playDrip({ volume: 0.03 })
      }
    }

    const click = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest(TARGET)
      if (target && !target.closest('[data-sound="custom"]')) playPlop()
    }

    document.addEventListener('pointerover', over)
    document.addEventListener('click', click)
    return () => {
      document.removeEventListener('pointerover', over)
      document.removeEventListener('click', click)
    }
  }, [on])

  return null
}
