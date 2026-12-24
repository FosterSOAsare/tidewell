import { useEffect, useState } from 'react'
import { TOAST_EVENT } from '../lib/copy'

/** Shows the "Copied …" confirmation fired by `copy()`. Mount once. */
export function Toast() {
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    let timer = 0
    const onToast = (e: Event) => {
      setMessage((e as CustomEvent<string>).detail)
      clearTimeout(timer)
      timer = window.setTimeout(() => setMessage(null), 1800)
    }
    window.addEventListener(TOAST_EVENT, onToast)
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast)
      clearTimeout(timer)
    }
  }, [])

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-3 font-mono text-xs text-bone shadow-overlay transition duration-300 ${
        message ? 'translate-y-0 opacity-100 ease-enter' : 'translate-y-4 opacity-0 ease-exit'
      }`}
    >
      {message}
    </div>
  )
}
