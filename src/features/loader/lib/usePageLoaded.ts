import { useSyncExternalStore } from 'react'
import { PAGE_LOADED_EVENT, isPageLoaded } from './loaded'

const subscribe = (onChange: () => void) => {
  window.addEventListener(PAGE_LOADED_EVENT, onChange)
  return () => window.removeEventListener(PAGE_LOADED_EVENT, onChange)
}

/** True once the page loader has gone (immediately, if it never played). */
export function usePageLoaded() {
  return useSyncExternalStore(subscribe, isPageLoaded, () => false)
}
