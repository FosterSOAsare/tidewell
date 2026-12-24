import { useSyncExternalStore } from 'react'
import { colorModeStore, type ColorMode } from './preferences'

/** The site's colour mode and a setter. */
export function useColorMode(): [ColorMode, (mode: ColorMode) => void] {
  const mode = useSyncExternalStore(colorModeStore.subscribe, colorModeStore.get, () => 'light' as const)
  return [mode, colorModeStore.set]
}
