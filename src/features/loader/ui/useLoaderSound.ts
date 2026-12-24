import { useEffect, useRef, useState } from 'react'
import type { MotionValue } from 'motion/react'
import { soundStore } from '@/shared/lib/preferences'
import { audioRunning, playDrip, playFlood, playPlop, unlockAudio } from '@/shared/lib/sounds'

/**
 * The loader's sound. While the drop fills, drops fall into it, each a little higher than the last
 * (as a glass rings higher as it fills); at 100% a fuller drop lands; then the flood rushes in.
 *
 * Browsers block sound on every page load until the visitor clicks or presses a key, so the loader
 * starts silent. A tap or key press anywhere during it wakes the sound from that moment on.
 * Returns `locked`: sound is on but still blocked (the loader shows its "Tap for sound" hint).
 */
export function useLoaderSound(phase: string, progress: MotionValue<number>) {
  const [locked, setLocked] = useState(() => soundStore.get() && !audioRunning())
  const full = useRef(false)
  const active = phase === 'filling' || phase === 'flooding'

  // Listen for the tap that lets the audio start, for as long as the loader is on screen.
  useEffect(() => {
    if (!active || !locked) return
    let live = true
    const wake = () => {
      void unlockAudio().then(() => {
        if (live && audioRunning()) setLocked(false)
      })
    }
    window.addEventListener('pointerdown', wake)
    window.addEventListener('keydown', wake)
    return () => {
      live = false
      window.removeEventListener('pointerdown', wake)
      window.removeEventListener('keydown', wake)
    }
  }, [active, locked])

  // Drops while filling, a fuller drop at 100%.
  useEffect(() => {
    if (phase !== 'filling') return
    let timer = 0
    const next = () => {
      timer = window.setTimeout(
        () => {
          const p = progress.get()
          if (audioRunning() && p < 0.98) playDrip({ pitch: 0.1 + p * 0.85, volume: 0.05, echo: false })
          next()
        },
        230 + Math.random() * 120,
      )
    }
    next()

    const stop = progress.on('change', (p) => {
      if (p >= 0.999 && !full.current) {
        full.current = true
        if (audioRunning()) playPlop()
      }
    })

    return () => {
      window.clearTimeout(timer)
      stop()
    }
  }, [phase, progress])

  // The flood, if the sound is awake by then; a tap during the flood still catches the most of it.
  useEffect(() => {
    if (phase === 'flooding' && audioRunning()) playFlood()
  }, [phase])
  useEffect(() => {
    if (phase === 'flooding' && !locked) playFlood()
    // Only when the sound wakes mid-flood.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locked])

  return { locked: locked && active }
}
