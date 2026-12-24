import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { DoubleSide, type Group, type Mesh } from 'three'
import { METALS } from '../finishes'

const HEIGHT = 2.6
const RADIUS = 0.85
const CUT = Math.PI * 1.45 // the shell is cut away to show the water inside

/**
 * A water heater drawn as a cutaway: an enamel shell opened at the front, copper and cold
 * connections on top, and the water inside rising to `level` (0–1) with a gentle slosh.
 */
export default function WaterTank({ level }: { level: number }) {
  const group = useRef<Group>(null)
  const water = useRef<Mesh>(null)
  const surface = useRef<Mesh>(null)
  const current = useRef(0)

  useFrame((state, dt) => {
    const k = 1 - Math.pow(0.02, Math.min(dt, 0.05))
    current.current += (Math.max(0.04, level) - current.current) * k
    const h = current.current * (HEIGHT - 0.2)
    const t = state.clock.elapsedTime

    if (water.current) {
      water.current.scale.y = h
      water.current.position.y = -HEIGHT / 2 + 0.1 + h / 2
    }
    if (surface.current) {
      surface.current.position.y = -HEIGHT / 2 + 0.1 + h
      surface.current.rotation.x = -Math.PI / 2 + Math.sin(t * 1.6) * 0.03
      surface.current.rotation.y = Math.cos(t * 1.2) * 0.03
    }
    if (group.current) group.current.rotation.y = 0.55 + Math.sin(t * 0.3) * 0.18
  })

  return (
    <group ref={group} rotation-x={0.18}>
      {/* Enamel shell, cut away at the front */}
      <mesh>
        <cylinderGeometry args={[RADIUS, RADIUS, HEIGHT, 96, 1, true, Math.PI * 0.55 + (Math.PI * 2 - CUT) / 2, CUT]} />
        <meshStandardMaterial color="#efece5" roughness={0.38} metalness={0.05} side={DoubleSide} />
      </mesh>
      {/* Insulation edge, showing the shell's thickness */}
      <mesh>
        <cylinderGeometry args={[RADIUS - 0.06, RADIUS - 0.06, HEIGHT, 96, 1, true, Math.PI * 0.55 + (Math.PI * 2 - CUT) / 2, CUT]} />
        <meshStandardMaterial color="#d9c29a" roughness={0.8} side={DoubleSide} />
      </mesh>
      {/* Top and base */}
      {[HEIGHT / 2, -HEIGHT / 2].map((y) => (
        <mesh key={y} position-y={y}>
          <cylinderGeometry args={[RADIUS + 0.02, RADIUS + 0.02, 0.08, 96]} />
          <meshStandardMaterial color="#e4e0d7" roughness={0.4} />
        </mesh>
      ))}

      {/* The water */}
      <mesh ref={water} scale-y={0.04}>
        <cylinderGeometry args={[RADIUS - 0.08, RADIUS - 0.08, 1, 96]} />
        <meshStandardMaterial color="#4f8f8c" roughness={0.12} metalness={0.1} transparent opacity={0.88} emissive="#1e5560" emissiveIntensity={0.35} />
      </mesh>
      <mesh ref={surface}>
        <circleGeometry args={[RADIUS - 0.08, 96]} />
        <meshStandardMaterial color="#8fb3ae" roughness={0.05} metalness={0.2} emissive="#8fb3ae" emissiveIntensity={0.25} />
      </mesh>

      {/* Hot (copper) and cold connections */}
      <mesh position={[0.32, HEIGHT / 2 + 0.3, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.55, 32]} />
        <meshStandardMaterial {...METALS.copper} envMapIntensity={1.2} />
      </mesh>
      <mesh position={[-0.32, HEIGHT / 2 + 0.3, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.55, 32]} />
        <meshStandardMaterial {...METALS.chrome} envMapIntensity={1.1} />
      </mesh>
      {/* Relief valve */}
      <mesh position={[RADIUS + 0.08, HEIGHT / 2 - 0.35, 0]} rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.06, 0.06, 0.22, 24]} />
        <meshStandardMaterial {...METALS.brass} envMapIntensity={1.2} />
      </mesh>
    </group>
  )
}
