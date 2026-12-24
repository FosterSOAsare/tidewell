import { useEffect, useState } from 'react'

/** The current time, refreshed every `every` milliseconds (a minute by default). */
export function useNow(every = 60_000) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), every)
    return () => window.clearInterval(id)
  }, [every])

  return now
}
