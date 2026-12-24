import { useMemo } from 'react'
import { Float } from '@react-three/drei'
import { LatheGeometry } from 'three'
import { dropProfile } from '../dropProfile'

const DROPS = [
  { position: [0.4, 0.2, 0], scale: 1, speed: 1.1, rotation: 0.18 },
  { position: [-1.25, -0.9, -0.8], scale: 0.55, speed: 1.6, rotation: -0.25 },
  { position: [1.45, -1.25, 0.4], scale: 0.38, speed: 2, rotation: 0.3 },
] as const

/** Three clear drops of water, hanging and bobbing gently. */
export default function WaterDrops() {
  const geometry = useMemo(() => new LatheGeometry(dropProfile(), 96), [])

  return (
    <>
      {DROPS.map((d, i) => (
        <Float key={i} speed={d.speed} rotationIntensity={0.35} floatIntensity={0.6}>
          <mesh geometry={geometry} position={d.position as unknown as [number, number, number]} scale={d.scale} rotation-z={d.rotation}>
            <meshPhysicalMaterial
              color="#dfeeea"
              transmission={1}
              thickness={0.9}
              ior={1.33}
              roughness={0.04}
              clearcoat={1}
              clearcoatRoughness={0.05}
              attenuationColor="#8fb3ae"
              attenuationDistance={2.2}
              envMapIntensity={1.4}
            />
          </mesh>
        </Float>
      ))}
    </>
  )
}
