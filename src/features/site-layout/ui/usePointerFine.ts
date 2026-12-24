import { useEffect, useState } from 'react'

/** True on devices with a precise pointer (a mouse or trackpad), where a cursor effect makes sense. */
export function usePointerFine() {
  const [fine, setFine] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(pointer: fine)')
    const update = () => setFine(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return fine
}
