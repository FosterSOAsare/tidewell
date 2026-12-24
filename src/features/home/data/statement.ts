import { COMPANY } from '@/shared/config/company'
import { IMAGES } from './images'

/** The short point of view after the hero, beside a quiet photograph. */
export const STATEMENT = {
  label: 'The Tidewell standard',
  photo: { ...IMAGES.copperShower, caption: 'Exposed copper, brass stops', plate: 'Pl. 02' },
  text: 'Most of what we do disappears behind a wall. We work as though it won’t: square runs, labelled valves, joints neat enough to photograph.',
  aside: 'It’s slower. It’s also why we’re so rarely called back.',
  footnote: `Licensed master plumbers since ${COMPANY.founded}`,
}
