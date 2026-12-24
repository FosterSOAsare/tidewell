import { useEffect } from 'react'
import { Outlet } from 'react-router'
import { AnimatePresence } from 'motion/react'
import { PageLoader } from '@/features/loader/ui/PageLoader'
import { useColorMode } from '@/shared/lib/useColorMode'
import { useUrgent } from '@/shared/lib/useUrgent'
import { CursorRing } from './CursorRing'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { UiSounds } from './UiSounds'
import { UrgentSheet } from './UrgentSheet'

/**
 * Header + page + footer for the public site, behind a one-time loader. Also hosts the site-wide
 * extras: dark mode (applied to <html> only while the site is shown), urgent mode, the cursor ring
 * and the interface sounds.
 */
export function SiteLayout() {
  const [mode] = useColorMode()
  const [urgent, setUrgent] = useUrgent()

  useEffect(() => {
    document.documentElement.dataset.mode = mode
    return () => {
      delete document.documentElement.dataset.mode
    }
  }, [mode])

  // Leaving the site (e.g. for the style guide) always ends urgent mode.
  useEffect(() => () => setUrgent(false), [setUrgent])

  return (
    <div className="flex min-h-screen flex-col">
      <PageLoader preload="/images/wall-tap.jpg" />
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-ink px-5 py-3 text-sm text-bone focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />

      <AnimatePresence>{urgent && <UrgentSheet />}</AnimatePresence>
      <CursorRing />
      <UiSounds />
    </div>
  )
}
