/** A tiny observable value for site-wide preferences, read in React with useSyncExternalStore. */
export function createStore<T>(initial: T, onChange?: (value: T) => void) {
  let value = initial
  const listeners = new Set<() => void>()

  return {
    get: () => value,
    set: (next: T) => {
      if (Object.is(next, value)) return
      value = next
      onChange?.(next)
      listeners.forEach((l) => l())
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}
