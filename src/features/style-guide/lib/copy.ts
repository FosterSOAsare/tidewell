export const TOAST_EVENT = 'tw-toast'

/** Copy text to the clipboard and announce it through the guide's <Toast />. */
export function copy(text: string) {
  navigator.clipboard?.writeText(text).catch(() => {})
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: `Copied ${text}` }))
}
