import { createStore } from './store'

export type ColorMode = 'light' | 'dark'

const saved = (key: string) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Private mode: the choice just won't persist.
  }
}

/** Light or dark. Remembered between visits; applied to <html data-mode> by the site layout. */
export const colorModeStore = createStore<ColorMode>(saved('tidewell-mode') === 'dark' ? 'dark' : 'light', (mode) => {
  save('tidewell-mode', mode)
  document.documentElement.dataset.mode = mode
})

/** Interface sounds. On unless the visitor turns them off (browsers stay silent until the first click); remembered. */
export const soundStore = createStore<boolean>(saved('tidewell-sound') !== 'off', (on) => save('tidewell-sound', on ? 'on' : 'off'))

/** Urgent mode: the emergency sheet is open and the page's accents turn signal red. */
export const urgentStore = createStore<boolean>(false, (on) => {
  if (on) document.documentElement.dataset.urgent = ''
  else delete document.documentElement.dataset.urgent
})
