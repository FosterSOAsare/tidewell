/**
 * Finishes we fit regularly. `swatch` is a finish-* utility from the brand theme; `metal` names its 3D material;
 * `care` is the one line we leave with the client.
 */
export const FINISHES = [
  {
    name: 'Unlacquered brass',
    note: 'Darkens with use, by design',
    care: 'Wipe it dry and let the patina come. A brass polish brings the shine back whenever you want it.',
    swatch: 'finish-brass',
    metal: 'brass',
  },
  {
    name: 'Polished nickel',
    note: 'Warmer than chrome',
    care: 'Mild soap and a soft cloth. Nothing abrasive, and it keeps its glow for decades.',
    swatch: 'finish-nickel',
    metal: 'nickel',
  },
  {
    name: 'Chrome',
    note: 'Bright, hard-wearing',
    care: 'Glass cleaner on a microfibre cloth keeps it mirror-bright. The easiest finish to live with.',
    swatch: 'finish-chrome',
    metal: 'chrome',
  },
  {
    name: 'Matte black',
    note: 'Shows water marks least',
    care: 'A soft, damp cloth only. Scouring pads will burnish shiny patches into the coating.',
    swatch: 'finish-black',
    metal: 'black',
  },
  {
    name: 'Copper',
    note: 'Left raw or sealed',
    care: 'Raw copper deepens to a warm brown. Ask us to lacquer it if you’d rather hold the first colour.',
    swatch: 'finish-copper',
    metal: 'copper',
  },
  {
    name: 'Oil-rubbed bronze',
    note: 'Dark, with brown undertones',
    care: 'Warm water and a soft cloth. The highlights wear in gently where hands touch it most.',
    swatch: 'finish-bronze',
    metal: 'bronze',
  },
] as const

export type Finish = (typeof FINISHES)[number]
