import { useSyncExternalStore } from 'react'
import { urgentStore } from './preferences'

/** Whether urgent mode is on, and a setter. */
export function useUrgent(): [boolean, (on: boolean) => void] {
  const on = useSyncExternalStore(urgentStore.subscribe, urgentStore.get, () => false)
  return [on, urgentStore.set]
}
