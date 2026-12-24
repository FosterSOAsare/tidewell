import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { MotionValue } from 'motion/react'
import { CatmullRomCurve3, Color, MeshStandardMaterial, TubeGeometry, Vector3, type Group } from 'three'
import { METALS } from '../finishes'

/** Where each part rests assembled, and how far it travels when the drawing explodes (top to bottom). */
const PARTS = [
  { rest: 1.18, travel: 1.35 }, // lever
  { rest: 0.86, travel: 0.95 }, // bonnet nut
  { rest: 0.52, travel: 0.55 }, // cartridge
  { rest: 0.2, travel: 0.2 }, // o-rings
  { rest: -0.35, travel: 0 }, // body and spout
  { rest: -1.15, travel: -0.75 }, // shank
]

const HIGHLIGHT = new Color('#d9c29a')

/**
 * A single-lever basin mixer that comes apart along its axis as `progress` runs 0 → 0.3,
 * then holds the exploded drawing while each part takes its turn to glow (0.3 → 1).
 */
export default function ExplodedTap({ progress }: { progress: MotionValue<number> }) {
  const group = useRef<Group>(null)
  const parts = useRef<(Group | null)[]>([])
  const spread = useRef(0)

  const materials = useMemo(
    () => [
      new MeshStandardMaterial({ ...METALS.brass, envMapIntensity: 1.25 }),
      new MeshStandardMaterial({ ...METALS.brass, envMapIntensity: 1.25 }),
      new MeshStandardMaterial({ color: '#ece8df', metalness: 0, roughness: 0.35 }),
      new MeshStandardMaterial({ color: '#1c1f20', metalness: 0, roughness: 0.6 }),
      new MeshStandardMaterial({ ...METALS.brass, envMapIntensity: 1.25 }),
      new MeshStandardMaterial({ ...METALS.brass, roughness: 0.45, envMapIntensity: 1 }),
    ],
    [],
  )

  const spout = useMemo(() => {
    const curve = new CatmullRomCurve3([new Vector3(0.3, 0.18, 0), new Vector3(0.95, 0.34, 0), new Vector3(1.38, 0.12, 0), new Vector3(1.45, -0.22, 0)])
    return new TubeGeometry(curve, 64, 0.12, 32, false)
  }, [])

  useFrame((state, dt) => {
    const p = Math.min(1, Math.max(0, progress.get()))
    const target = Math.min(1, p / 0.3)
    const k = 1 - Math.pow(0.002, Math.min(dt, 0.05))
    spread.current += (target - spread.current) * k
    const eased = spread.current * spread.current * (3 - 2 * spread.current)

    // After the explosion, one part at a time takes the light.
    const active = p < 0.3 ? -1 : Math.min(PARTS.length - 1, Math.floor(((p - 0.3) / 0.7) * PARTS.length))

    PARTS.forEach((part, i) => {
      const g = parts.current[i]
      if (g) g.position.y = part.rest + part.travel * eased
      const m = materials[i]
      const glow = i === active ? 0.32 : 0
      m.emissive.copy(HIGHLIGHT)
      m.emissiveIntensity += (glow - m.emissiveIntensity) * k
    })

    const root = group.current
    if (root) {
      root.rotation.y = -0.6 + Math.sin(state.clock.elapsedTime * 0.25) * 0.35
      root.rotation.x = 0.12
    }
  })

  const set = (i: number) => (g: Group | null) => {
    parts.current[i] = g
  }

  return (
    <group ref={group} position={[-0.25, -0.1, 0]}>
      {/* Lever handle */}
      <group ref={set(0)}>
        <mesh material={materials[0]}>
          <cylinderGeometry args={[0.26, 0.3, 0.22, 64]} />
        </mesh>
        <mesh position={[0.62, 0.12, 0]} rotation-z={Math.PI / 2 - 0.18} material={materials[0]}>
          <capsuleGeometry args={[0.085, 1.05, 12, 32]} />
        </mesh>
      </group>

      {/* Bonnet nut: a hex */}
      <group ref={set(1)}>
        <mesh material={materials[1]}>
          <cylinderGeometry args={[0.38, 0.38, 0.26, 6]} />
        </mesh>
      </group>

      {/* Ceramic cartridge with its spline stem */}
      <group ref={set(2)}>
        <mesh material={materials[2]}>
          <cylinderGeometry args={[0.27, 0.27, 0.42, 48]} />
        </mesh>
        <mesh position-y={0.3} material={materials[1]}>
          <cylinderGeometry args={[0.07, 0.07, 0.2, 24]} />
        </mesh>
      </group>

      {/* O-rings */}
      <group ref={set(3)}>
        {[0.05, -0.08].map((y) => (
          <mesh key={y} position-y={y} rotation-x={Math.PI / 2} material={materials[3]}>
            <torusGeometry args={[0.33, 0.035, 16, 64]} />
          </mesh>
        ))}
      </group>

      {/* Body and spout */}
      <group ref={set(4)}>
        <mesh material={materials[4]}>
          <cylinderGeometry args={[0.36, 0.46, 1.0, 64]} />
        </mesh>
        <mesh geometry={spout} material={materials[4]} />
        <mesh position-y={-0.56} material={materials[4]}>
          <cylinderGeometry args={[0.62, 0.66, 0.1, 64]} />
        </mesh>
      </group>

      {/* Mounting shank and its nut */}
      <group ref={set(5)}>
        <mesh material={materials[5]}>
          <cylinderGeometry args={[0.13, 0.13, 0.85, 32]} />
        </mesh>
        <mesh position-y={-0.3} material={materials[5]}>
          <cylinderGeometry args={[0.3, 0.3, 0.12, 6]} />
        </mesh>
      </group>
    </group>
  )
}
