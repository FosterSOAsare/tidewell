/*
 * Photography for the home page, stored in /public/images.
 * All from Pexels (free to use under the Pexels license: https://www.pexels.com/license/).
 * Source pages are kept here so each photo can be traced or swapped later.
 */
export const IMAGES = {
  copperShower: {
    src: '/images/copper-shower.jpg',
    width: 1600,
    height: 2400,
    alt: 'An exposed copper shower with brass stop valves above a white bathtub, against dark louvred panels',
    source: 'https://www.pexels.com/photo/faucets-and-bathtub-6123308/',
  },
  bathroomWalnut: {
    src: '/images/bathroom-walnut.jpg',
    width: 2000,
    height: 1335,
    alt: 'A calm bathroom with a walnut vanity, twin basins and a freestanding bath beneath a tall window',
    source: 'https://www.pexels.com/photo/contemporary-bathroom-with-minimalistic-interior-7045908/',
  },
  copperTee: {
    src: '/images/copper-tee.jpg',
    width: 1200,
    height: 1800,
    alt: 'A soldered copper tee joint, close up against black',
    source: 'https://www.pexels.com/photo/copper-pipes-on-black-background-3721272/',
  },
  handsFitting: {
    src: '/images/hands-fitting.jpg',
    width: 1600,
    height: 1067,
    alt: 'A plumber’s gloved hands tightening a fitting on a water line',
    source: 'https://www.pexels.com/photo/plumber-installs-pipe-fittings-6419128/',
  },
  plumberVise: {
    src: '/images/plumber-vise.jpg',
    width: 1200,
    height: 1799,
    alt: 'A plumber cutting a length of copper pipe held in a bench vise',
    source: 'https://www.pexels.com/photo/close-up-of-plumber-working-with-copper-pipe-39885416/',
  },
  bathroomTub: {
    src: '/images/bathroom-tub.jpg',
    width: 1600,
    height: 1067,
    alt: 'A bathroom with a wooden vanity and a clean white bathtub',
    source: 'https://www.pexels.com/photo/bathroom-with-wooden-furniture-and-clean-white-bathtub-6908370/',
  },
  faucetNickel: {
    src: '/images/faucet-nickel.jpg',
    width: 1400,
    height: 933,
    alt: 'A brushed nickel faucet on a white basin',
    source: 'https://www.pexels.com/photo/stainless-steel-faucet-on-white-ceramic-sink-12196323/',
  },
  wrenchPlans: {
    src: '/images/wrench-plans.jpg',
    width: 1600,
    height: 1067,
    alt: 'A wrench and braided supply hoses resting on a plumbing drawing',
    source: 'https://www.pexels.com/photo/wrench-and-pipes-on-sketch-14953886/',
  },
  wallTap: {
    src: '/images/wall-tap.jpg',
    width: 1000,
    height: 1500,
    alt: 'A single chrome tap on a plain white wall, fed by an exposed pipe',
    source: 'https://www.pexels.com/photo/minimalist-black-and-white-faucet-on-wall-36282872/',
  },
} as const

export type Photo = (typeof IMAGES)[keyof typeof IMAGES]
