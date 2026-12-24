import { useEffect } from 'react'

/** Fades `[data-reveal]` elements in as they enter the viewport. Call once per page. */
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
