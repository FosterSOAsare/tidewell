import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { MotionValue } from 'motion/react'
import type { Group } from 'three'
import { METALS } from '../finishes'

const BRASS = { ...METALS.brass, envMapIntensity: 1.2 }
const COPPER = { ...METALS.copper, envMapIntensity: 1.1 }

/** A brass tee fitting joining three copper pipes. Turns slowly; scroll tips it forward. */
export default function TeeFitting({ progress }: { progress?: MotionValue<number> }) {
  const group = useRef<Group>(null)

  useFrame((_, dt) => {
    const g = group.current
    if (!g) return
    g.rotation.y += Math.min(dt, 0.05) * 0.35
    const target = 0.35 + ((progress?.get() ?? 0.5) - 0.5) * 0.8
    g.rotation.x += (target - g.rotation.x) * 0.06
  })

  return (
    <group ref={group} rotation={[0.35, 0.7, 0.12]} position={[0, -0.35, 0]}>
      {/* Body: run and branch, joined by a sphere */}
      <mesh rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.46, 0.46, 1.7, 64]} />
        <meshStandardMaterial {...BRASS} />
      </mesh>
      <mesh position-y={0.5}>
        <cylinderGeometry args={[0.46, 0.46, 1, 64]} />
        <meshStandardMaterial {...BRASS} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.47, 48, 32]} />
        <meshStandardMaterial {...BRASS} />
      </mesh>

      {/* Collars at each socket */}
      {[
        { position: [0.85, 0, 0], rotation: [0, 0, Math.PI / 2] },
        { position: [-0.85, 0, 0], rotation: [0, 0, Math.PI / 2] },
        { position: [0, 1, 0], rotation: [0, 0, 0] },
      ].map((c, i) => (
        <mesh key={i} position={c.position as [number, number, number]} rotation={c.rotation as [number, number, number]}>
          <cylinderGeometry args={[0.55, 0.55, 0.26, 64]} />
          <meshStandardMaterial {...BRASS} roughness={0.2} />
        </mesh>
      ))}

      {/* Copper pipes */}
      {[
        { position: [1.55, 0, 0], rotation: [0, 0, Math.PI / 2], length: 1.2 },
        { position: [-1.55, 0, 0], rotation: [0, 0, Math.PI / 2], length: 1.2 },
        { position: [0, 1.65, 0], rotation: [0, 0, 0], length: 1.05 },
      ].map((p, i) => (
        <mesh key={i} position={p.position as [number, number, number]} rotation={p.rotation as [number, number, number]}>
          <cylinderGeometry args={[0.36, 0.36, p.length, 64, 1, true]} />
          <meshStandardMaterial {...COPPER} side={2} />
        </mesh>
      ))}
    </group>
  )
}
