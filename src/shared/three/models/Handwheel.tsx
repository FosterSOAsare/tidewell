import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { MotionValue } from 'motion/react'
import type { Group } from 'three'
import { METALS } from '../finishes'

const SPOKES = 5

/** A gate valve's handwheel on its stem. Scrolling through the prices turns it. */
export default function Handwheel({ progress }: { progress: MotionValue<number> }) {
  const wheel = useRef<Group>(null)

  useFrame((state) => {
    const w = wheel.current
    if (!w) return
    const target = -(progress.get() * Math.PI * 1.5) - state.clock.elapsedTime * 0.04
    w.rotation.z += (target - w.rotation.z) * 0.08
  })

  return (
    <group rotation={[-0.42, 0.5, 0]}>
      <group ref={wheel}>
        {/* Rim */}
        <mesh>
          <torusGeometry args={[1.15, 0.12, 32, 128]} />
          <meshStandardMaterial {...METALS.brass} envMapIntensity={1.25} />
        </mesh>
        {/* Spokes */}
        {Array.from({ length: SPOKES }, (_, i) => {
          const a = (i / SPOKES) * Math.PI * 2
          return (
            <mesh key={i} position={[Math.cos(a) * 0.58, Math.sin(a) * 0.58, 0]} rotation-z={a - Math.PI / 2}>
              <cylinderGeometry args={[0.06, 0.075, 1.12, 24]} />
              <meshStandardMaterial {...METALS.brass} envMapIntensity={1.25} />
            </mesh>
          )
        })}
        {/* Hub and nut */}
        <mesh rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.26, 0.26, 0.34, 48]} />
          <meshStandardMaterial {...METALS.brass} roughness={0.2} />
        </mesh>
        <mesh rotation-x={Math.PI / 2} position-z={0.22}>
          <cylinderGeometry args={[0.15, 0.15, 0.16, 6]} />
          <meshStandardMaterial {...METALS.nickel} />
        </mesh>
      </group>
      {/* Stem, running back into the valve */}
      <mesh rotation-x={Math.PI / 2} position-z={-0.9}>
        <cylinderGeometry args={[0.11, 0.11, 1.5, 32]} />
        <meshStandardMaterial {...METALS.nickel} />
      </mesh>
    </group>
  )
}
