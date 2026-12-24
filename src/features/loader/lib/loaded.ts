/*
 * Page-loaded state, kept on <html data-loaded> and announced with a window event.
 * Entrance animations wait for it (see usePageLoaded), so they start as the loader leaves.
 */

export const PAGE_LOADED_EVENT = 'tidewell:loaded'

let played = false

/** True until the loader has played once this page load; false for reduced motion. */
export function shouldPlayLoader() {
  return !played && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function markLoaderPlayed() {
  played = true
}

export function isPageLoaded() {
  return 'loaded' in document.documentElement.dataset
}

export function markPageLoaded() {
  played = true
  if (isPageLoaded()) return
  document.documentElement.dataset.loaded = ''
  window.dispatchEvent(new Event(PAGE_LOADED_EVENT))
}
