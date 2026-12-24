/**
 * What the guide says about each token. Values are NOT repeated here: the guide
 * reads them live from the Tailwind theme in src/index.css, so the two can't drift.
 */

export type ColorDoc = { name: string; token: string; role: string }

const c = (name: string, role: string): ColorDoc => ({
  name,
  token: name.toLowerCase().replace(/\s+/g, '-'),
  role,
})

export const COLORS = {
  brand: [
    c('Deep Tide', 'Primary brand. Headers, primary actions, dark grounds.'),
    c('Tide', 'Hover and pressed states. Secondary emphasis.'),
    c('Seaglass', 'Soft accent on dark grounds. Focus halos, diagrams.'),
    c('Brass', 'The signature. Rules, numerals and marks only, never fills.'),
    c('Brass Light', 'Brass on dark grounds. The monogram, fine details.'),
  ],
  neutral: [
    c('Ink', 'Primary text. The deepest ground.'),
    c('Graphite', 'Raised surfaces in dark mode.'),
    c('Slate', 'Secondary text and icons.'),
    c('Fog', 'Disabled text and placeholders.'),
    c('Stone', 'Hairlines, borders, dividers.'),
    c('Linen', 'Raised and alternate surfaces.'),
    c('Bone', 'Our paper. The page itself.'),
    c('Paper', 'Cards and fields that sit on Bone.'),
  ],
  functional: [
    c('Signal', 'Emergencies and errors. Nothing else.'),
    c('Moss', 'Success, confirmed, completed.'),
    c('Amber', 'Warnings and pending states.'),
  ],
}

/** Share of a typical composition, by area. */
export const PROPORTION = [
  { token: 'bone', name: 'Bone', share: 58 },
  { token: 'deep-tide', name: 'Deep Tide', share: 22 },
  { token: 'linen', name: 'Linen', share: 12 },
  { token: 'ink', name: 'Ink', share: 6 },
  { token: 'brass', name: 'Brass', share: 2 },
]

export const FINISHES = [
  { code: 'FN-01', name: 'Unlacquered Brass', utility: 'finish-brass', use: 'House finish. Van hardware, uniform buttons, embossed stationery, door plaques.', primary: true },
  { code: 'FN-02', name: 'Brushed Nickel', utility: 'finish-nickel', use: 'Fixture recommendations for contemporary homes. Signage frames.' },
  { code: 'FN-03', name: 'Polished Chrome', utility: 'finish-chrome', use: 'Product photography sets, tool presentation cases.' },
  { code: 'FN-04', name: 'Matte Black', utility: 'finish-black', use: 'Toolboxes, uniforms, vehicle wheels and trim.' },
  { code: 'FN-05', name: 'Aged Copper', utility: 'finish-copper', use: 'Heritage pieces: anniversary gifts, the founder’s plaque.' },
  { code: 'FN-06', name: 'Oil-Rubbed Bronze', utility: 'finish-bronze', use: 'Leather-and-metal goods: key fobs, folio corners.' },
]

export type TypeStep = {
  token: string
  classes: string
  spec: string
  sample: string
}

/** The type scale, written as the exact Tailwind classes to use. */
export const TYPE_SCALE: TypeStep[] = [
  { token: 'Display XL', classes: 'font-display text-[clamp(3.5rem,8vw,6rem)] font-light leading-[0.95] tracking-[-0.035em]', spec: 'Fraunces 300 · 96/91', sample: 'Water, well kept.' },
  { token: 'Display', classes: 'font-display text-[clamp(2.75rem,5.5vw,4rem)] font-light leading-none tracking-[-0.03em]', spec: 'Fraunces 300 · 64/64', sample: 'Master plumbers.' },
  { token: 'Heading 1', classes: 'font-display text-[2.75rem] leading-[1.08] tracking-[-0.02em]', spec: 'Fraunces 400 · 44/48', sample: 'Craft you never see' },
  { token: 'Heading 2', classes: 'font-display text-[2rem] leading-[1.15] tracking-[-0.015em]', spec: 'Fraunces 400 · 32/37', sample: 'Tankless water heaters' },
  { token: 'Heading 3', classes: 'text-[1.375rem] font-semibold leading-snug tracking-[-0.01em]', spec: 'Inter 600 · 22/29', sample: 'Fixed, written pricing' },
  { token: 'Body Large', classes: 'text-[1.1875rem] leading-relaxed', spec: 'Inter 400 · 19/30', sample: 'A master plumber arrives within the hour, with the right parts already on board.' },
  { token: 'Body', classes: 'text-base leading-relaxed', spec: 'Inter 400 · 16/26', sample: 'Every job is quoted in writing before work begins, and guaranteed for two years.' },
  { token: 'Small', classes: 'text-sm', spec: 'Inter 400 · 14/20', sample: 'Licensed, insured and background-checked.' },
  { token: 'Eyebrow', classes: 'eyebrow', spec: 'Inter 600 · 12 · +0.2em', sample: 'Residential services' },
  { token: 'Figures', classes: 'font-mono text-[0.8125rem]', spec: 'JetBrains Mono 450 · 13/20', sample: '$2,940.00 · Est. TW-20418 · 60 psi' },
]

/** Tailwind's spacing unit is 4px, so the brand scale maps straight onto it. */
export const SPACING = [1, 2, 3, 4, 6, 8, 12, 16, 24, 32].map((n) => ({ step: n, px: n * 4 }))

export const RADII = [
  { cls: 'rounded-none', value: '0', use: 'Rules, tables, full-bleed bands' },
  { cls: 'rounded-sm', value: '4px', use: 'Fields, badges, small controls' },
  { cls: 'rounded-md', value: '10px', use: 'Cards, menus, panels' },
  { cls: 'rounded-lg', value: '20px', use: 'Feature panels, drawings' },
  { cls: 'rounded-full', value: '999px', use: 'Buttons and chips' },
]

export const ELEVATION = [
  { cls: 'shadow-none', use: 'Flat on the page. The default.' },
  { cls: 'shadow-rest', use: 'Resting cards and fields.' },
  { cls: 'shadow-raised', use: 'Hovered cards, popovers.' },
  { cls: 'shadow-overlay', use: 'Dialogs and sheets.' },
]

export const MOTION = [
  { cls: 'ease-standard', curve: 'cubic-bezier(0.2, 0, 0, 1)', ms: 240, use: 'Most transitions: hovers, toggles.' },
  { cls: 'ease-enter', curve: 'cubic-bezier(0.05, 0.7, 0.1, 1)', ms: 420, use: 'Arrivals: menus, sheets, toasts.' },
  { cls: 'ease-exit', curve: 'cubic-bezier(0.3, 0, 0.8, 0.15)', ms: 180, use: 'Departures. Always quicker than arrivals.' },
]

/** Every color token, in guide order. */
export const ALL_TOKENS = [...COLORS.brand, ...COLORS.neutral, ...COLORS.functional].map((c) => c.token)
