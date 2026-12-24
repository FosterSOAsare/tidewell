import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { MotionValue } from 'motion/react'
import { CurvePath, LineCurve3, QuadraticBezierCurve3, Quaternion, TubeGeometry, Vector3, type Group, type Mesh } from 'three'
import { METALS } from '../finishes'

const RADIAL = 20
const TUBULAR = 640
/** World width the run should fill, whatever the canvas proportions. */
const SPAN = 15.5

const v = (x: number, y: number) => new Vector3(x, y, 0)

/** A copper run with square, radiused bends, like pipework set out properly. */
function buildPath() {
  const path = new CurvePath<Vector3>()
  path.add(new LineCurve3(v(-7.5, -0.55), v(-3.3, -0.55)))
  path.add(new QuadraticBezierCurve3(v(-3.3, -0.55), v(-2.8, -0.55), v(-2.8, -0.05)))
  path.add(new LineCurve3(v(-2.8, -0.05), v(-2.8, 0.25)))
  path.add(new QuadraticBezierCurve3(v(-2.8, 0.25), v(-2.8, 0.75), v(-2.3, 0.75)))
  path.add(new LineCurve3(v(-2.3, 0.75), v(2.3, 0.75)))
  path.add(new QuadraticBezierCurve3(v(2.3, 0.75), v(2.8, 0.75), v(2.8, 0.25)))
  path.add(new LineCurve3(v(2.8, 0.25), v(2.8, -0.05)))
  path.add(new QuadraticBezierCurve3(v(2.8, -0.05), v(2.8, -0.55), v(3.3, -0.55)))
  path.add(new LineCurve3(v(3.3, -0.55), v(7.5, -0.55)))
  return path
}

/** Where the brass couplings sit along the run (0 → 1), one for each step of a visit. */
const COUPLINGS = [0.12, 0.37, 0.63, 0.88]

/** A copper pipe that lays itself along the section as you scroll, with brass couplings at each step. */
export default function PipeRun({ progress }: { progress: MotionValue<number> }) {
  const group = useRef<Group>(null)
  const couplings = useRef<(Mesh | null)[]>([])
  const shown = useRef(0)

  const { geometry, total, fittings } = useMemo(() => {
    const path = buildPath()
    const geometry = new TubeGeometry(path, TUBULAR, 0.12, RADIAL, false)
    const up = new Vector3(0, 1, 0)
    const fittings = COUPLINGS.map((t) => ({
      t,
      position: path.getPointAt(t),
      quaternion: new Quaternion().setFromUnitVectors(up, path.getTangentAt(t).normalize()),
    }))
    return { geometry, total: geometry.index!.count, fittings }
  }, [])

  useFrame((state, dt) => {
    // Keep the run spanning the canvas width.
    const cam = state.camera as { fov?: number; position: Vector3 }
    if (cam.fov) {
      const halfTan = Math.tan(((cam.fov / 2) * Math.PI) / 180)
      cam.position.z = Math.max(5, SPAN / (2 * halfTan * state.viewport.aspect))
    }

    // Ease the drawn length towards the scroll position.
    const goal = Math.min(1, Math.max(0, progress.get()))
    shown.current += (goal - shown.current) * (1 - Math.pow(0.002, Math.min(dt, 0.05)))
    const segment = RADIAL * 6
    geometry.setDrawRange(0, Math.floor((total / segment) * shown.current) * segment)

    couplings.current.forEach((m, i) => {
      if (!m) return
      const s = shown.current > fittings[i].t ? 1 : 0.001
      m.scale.setScalar(m.scale.x + (s - m.scale.x) * 0.12)
    })

    const g = group.current
    if (g) g.rotation.x = 0.32 + Math.sin(state.clock.elapsedTime * 0.4) * 0.03
  })

  return (
    <group ref={group} rotation={[0.32, -0.12, 0]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial {...METALS.copper} envMapIntensity={1.1} />
      </mesh>
      {fittings.map((f, i) => (
        <mesh
          key={f.t}
          ref={(m) => {
            couplings.current[i] = m
          }}
          position={f.position}
          quaternion={f.quaternion}
          scale={0.001}
        >
          <cylinderGeometry args={[0.2, 0.2, 0.42, 48]} />
          <meshStandardMaterial {...METALS.brass} envMapIntensity={1.2} />
        </mesh>
      ))}
    </group>
  )
}
