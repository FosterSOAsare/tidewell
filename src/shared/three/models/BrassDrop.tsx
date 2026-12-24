import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { LatheGeometry, type Mesh } from 'three'
import { dropProfile } from '../dropProfile'
import { METALS } from '../finishes'

/** The brand droplet, solid brass. Each new `spins` sends it round once more. */
export default function BrassDrop({ spins = 0 }: { spins?: number }) {
  const mesh = useRef<Mesh>(null)
  const geometry = useMemo(() => new LatheGeometry(dropProfile(), 128), [])

  useFrame((state) => {
    const m = mesh.current
    if (!m) return
    const target = spins * Math.PI * 2 + state.clock.elapsedTime * 0.3
    m.rotation.y += (target - m.rotation.y) * 0.05
  })

  return (
    <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.5}>
      <mesh ref={mesh} geometry={geometry} rotation-z={0.12}>
        <meshStandardMaterial {...METALS.brass} roughness={0.18} envMapIntensity={1.3} />
      </mesh>
    </Float>
  )
}
