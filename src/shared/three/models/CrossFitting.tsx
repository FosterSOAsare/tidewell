import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { METALS } from '../finishes'

const ARMS = [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2]

/** A four-way brass cross. It turns a quarter when a question is opened, like a valve. */
export default function CrossFitting({ turns }: { turns: number }) {
  const group = useRef<Group>(null)

  useFrame((state) => {
    const g = group.current
    if (!g) return
    const target = turns * (Math.PI / 2)
    g.rotation.z += (target - g.rotation.z) * 0.07
    g.rotation.y = 0.5 + Math.sin(state.clock.elapsedTime * 0.4) * 0.25
  })

  return (
    <group rotation-x={0.35}>
      <group ref={group}>
        <mesh>
          <sphereGeometry args={[0.5, 48, 32]} />
          <meshStandardMaterial {...METALS.brass} envMapIntensity={1.2} />
        </mesh>
        {ARMS.map((a) => (
          <group key={a} rotation-z={a}>
            <mesh position-y={0.62}>
              <cylinderGeometry args={[0.4, 0.4, 1.05, 48]} />
              <meshStandardMaterial {...METALS.brass} envMapIntensity={1.2} />
            </mesh>
            <mesh position-y={1.2}>
              <cylinderGeometry args={[0.48, 0.48, 0.24, 48]} />
              <meshStandardMaterial {...METALS.brass} roughness={0.2} envMapIntensity={1.2} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}
