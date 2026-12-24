import { useCallback, useEffect, useState } from 'react'

/**
 * An index that steps through `count` items on a timer while `running`,
 * and stops for good once the visitor picks one themselves.
 */
export function useAutoCycle(count: number, running: boolean, interval = 1800) {
  const [index, setIndex] = useState(0)
  const [taken, setTaken] = useState(false)

  useEffect(() => {
    if (!running || taken) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), interval)
    return () => window.clearInterval(id)
  }, [running, taken, count, interval])

  const choose = useCallback((i: number) => {
    setTaken(true)
    setIndex(i)
  }, [])

  return { index, choose }
}
