import { useSyncExternalStore } from 'react'
import { soundStore } from './preferences'

/** Whether hover sounds are on, and a setter. */
export function useSoundOn(): [boolean, (on: boolean) => void] {
  const on = useSyncExternalStore(soundStore.subscribe, soundStore.get, () => false)
  return [on, soundStore.set]
}
