/*
 * Published prices.
 * PLACEHOLDERS: every figure here must be replaced with real prices before launch.
 */

export type Price = {
  code: string
  item: string
  detail: string
  amount: string
  /** True when the amount is a starting price. */
  from: boolean
}

/** Where every job starts, set apart at the head of the list. */
export const DIAGNOSTIC: Price = {
  code: 'DX-01',
  item: 'Diagnostic visit',
  detail: 'Up to an hour on site with a master plumber. Credited in full against any work we do.',
  amount: '$95',
  from: false,
}

export const PRICES: Price[] = [
  { code: 'FX-02', item: 'Faucet replacement', detail: 'Deck or wall-mounted. Your fixture or ours.', amount: '$285', from: true },
  { code: 'FX-04', item: 'Toilet replacement', detail: 'Removal and disposal of the old one included.', amount: '$395', from: true },
  { code: 'DR-01', item: 'Drain clearing', detail: 'Camera survey included, with the footage sent to you.', amount: '$225', from: true },
  { code: 'WH-50', item: 'Tank water heater, 50 gal', detail: 'Installed, tested, old unit recycled.', amount: '$1,850', from: true },
  { code: 'WH-T1', item: 'Tankless water heater', detail: 'Sized to your peak demand. Venting and gas line checked.', amount: '$3,620', from: true },
  { code: 'RP-03', item: 'Whole-house re-pipe', detail: 'Three-bedroom home, copper or PEX, walls patched.', amount: '$6,400', from: true },
]

/** What every price includes, listed under the diagnostic. */
export const PRICE_PROMISES = ['Labour and standard parts included', 'A fixed quote, in writing, before work starts', 'Ten-year guarantee on our work']
