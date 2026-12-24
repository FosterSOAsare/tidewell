import { useEffect, useState } from 'react'
import { toHex } from './toHex'

/** Read the current value of each `--color-<token>` from the Tailwind theme. */
export function useThemeColors(tokens: string[]) {
  const [values, setValues] = useState<Record<string, string>>({})
  const key = tokens.join(',')
  useEffect(() => {
    setValues(Object.fromEntries(key.split(',').map((t) => [t, toHex(`var(--color-${t})`)])))
  }, [key])
  return values
}
