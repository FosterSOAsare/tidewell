import { IMAGES, type Photo } from './images'

export type Service = {
  name: string
  summary: string
  /** Starting price, or null when every job is quoted. PLACEHOLDER prices. */
  from: number | null
  photo: Photo
}

export const SERVICES: Service[] = [
  {
    name: 'Leaks & repairs',
    summary: 'A weeping joint, a dripping tap, the stain spreading across the ceiling below. Found, fixed, and the cause explained.',
    from: 185,
    photo: IMAGES.handsFitting,
  },
  {
    name: 'Re-piping',
    summary: 'Whole-house re-pipes in copper or PEX, planned room by room so you’re never without water overnight.',
    from: 6400,
    photo: IMAGES.copperTee,
  },
  {
    name: 'Water heaters',
    summary: 'Tank and tankless, sized to how your household actually uses hot water. The old unit leaves with us.',
    from: 1850,
    photo: IMAGES.plumberVise,
  },
  {
    name: 'Fixtures',
    summary: 'Faucets, showers, baths and toilets, fitted to the maker’s specification, whatever the finish.',
    from: 285,
    photo: IMAGES.faucetNickel,
  },
  {
    name: 'Bathroom plumbing',
    summary: 'The plumbing side of a renovation, from first fix to the last bead of sealant, alongside your builder.',
    from: null,
    photo: IMAGES.bathroomTub,
  },
  {
    name: 'Drains',
    summary: 'A camera survey first, then clearing or repair. You see the footage before we recommend anything.',
    from: 225,
    photo: IMAGES.wrenchPlans,
  },
]
