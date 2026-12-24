import { IMAGES } from './images'

/** What happens on a visit, in order, each with the photograph shown beside it. */
export const PROCESS = [
  {
    when: 'The day before',
    title: 'A call, not a text',
    body: 'Your plumber rings to confirm the window, asks what they’ll find, and brings the right parts the first time.',
    photo: IMAGES.wrenchPlans,
  },
  {
    when: 'On arrival',
    title: 'Covers on, sheets down',
    body: 'Shoe covers at the door and dust sheets from the door to the job. We leave the house as we found it, or tidier.',
    photo: IMAGES.plumberVise,
  },
  {
    when: 'Before any work',
    title: 'A price in writing',
    body: 'We diagnose, explain what we found in plain words, and give you a fixed price. Nothing starts until you agree to it.',
    photo: IMAGES.handsFitting,
  },
  {
    when: 'When we leave',
    title: 'Tested and handed over',
    body: 'Every joint is pressure-tested. You get photos of the work, a note of what was done, and the ten-year guarantee.',
    photo: IMAGES.copperTee,
  },
]

export type ProcessStep = (typeof PROCESS)[number]
