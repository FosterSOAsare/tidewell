import { PRICES } from '../data/pricing'

export type Household = { people: number; bathrooms: number; tub: boolean }

/** Standard tank sizes, in US gallons. */
export const TANK_SIZES = [40, 50, 65, 80] as const
const LARGEST = TANK_SIZES[TANK_SIZES.length - 1]

/**
 * A rough tank size for a household: a base, a share per person, a little per extra bathroom,
 * and more for a soaking tub. A design illustration, not a sizing calculation; the survey decides.
 */
export function sizeHeater({ people, bathrooms, tub }: Household) {
  const demand = 18 + people * 6 + (bathrooms - 1) * 3 + (tub ? 8 : 0)
  const gallons = TANK_SIZES.find((size) => size >= demand) ?? LARGEST
  const tankless = people <= 3 && !tub
  const tank = PRICES.find((p) => p.code === 'WH-50')
  const instant = PRICES.find((p) => p.code === 'WH-T1')

  return {
    gallons,
    /** 0–1: how full the drawing's tank is. */
    level: gallons / LARGEST,
    tankless,
    tankPrice: tank?.amount ?? '',
    tanklessPrice: instant?.amount ?? '',
  }
}
