import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, MeshStandardMaterial, type Group } from 'three'
import { METALS, type Metal } from '../finishes'

/**
 * A lever tap handle on its escutcheon. Its material eases into whichever finish
 * is chosen, and each change gives the handle one unhurried turn, as if presented anew.
 */
export default function FinishLever({ finish }: { finish: Metal }) {
  const group = useRef<Group>(null)
  const material = useMemo(() => new MeshStandardMaterial({ ...METALS.brass, envMapIntensity: 1.2 }), [])
  const target = useMemo(() => new Color(), [])
  const shown = useRef(finish)
  const turn = useRef(0)

  useFrame((state, dt) => {
    const step = Math.min(dt, 0.05)
    if (shown.current !== finish) {
      shown.current = finish
      // Skimming across the picker shouldn't wind it up: only start a new turn once the last is mostly done.
      if (turn.current > -Math.PI) turn.current -= Math.PI * 2
    }
    turn.current += (0 - turn.current) * (1 - Math.pow(0.004, step))

    const spec = METALS[finish]
    const k = 1 - Math.pow(0.0002, step)
    target.set(spec.color)
    material.color.lerp(target, k)
    material.metalness += (spec.metalness - material.metalness) * k
    material.roughness += (spec.roughness - material.roughness) * k

    const g = group.current
    if (g) {
      g.rotation.y = -0.5 + Math.sin(state.clock.elapsedTime * 0.35) * 0.45 + turn.current
      g.rotation.x = 0.28 + Math.sin(state.clock.elapsedTime * 0.5) * 0.04
    }
  })

  return (
    <group ref={group} position={[0, -0.2, 0]}>
      {/* Escutcheon */}
      <mesh position-y={-1.05} material={material}>
        <cylinderGeometry args={[1.05, 1.1, 0.16, 96]} />
      </mesh>
      {/* Body, slightly tapered */}
      <mesh position-y={-0.35} material={material}>
        <cylinderGeometry args={[0.4, 0.5, 1.25, 96]} />
      </mesh>
      {/* Cap */}
      <mesh position-y={0.38} material={material}>
        <cylinderGeometry args={[0.52, 0.46, 0.28, 96]} />
      </mesh>
      {/* Lever */}
      <mesh position={[0.95, 0.52, 0]} rotation-z={Math.PI / 2 - 0.12} material={material}>
        <capsuleGeometry args={[0.13, 1.75, 12, 32]} />
      </mesh>
    </group>
  )
}
