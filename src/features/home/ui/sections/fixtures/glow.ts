import { METALS } from '@/shared/three/finishes'
import type { Finish } from '../../../data/fixtures'

/** The light colour each finish casts. Matte black would vanish on dark ground, so it lends a cool seaglass. */
export const glowFor = (metal: Finish['metal']) => (metal === 'black' ? '#8fb3ae' : METALS[metal].color)
