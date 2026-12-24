import { Suspense, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import type { FrameMode } from './SceneSlot'

type Props = {
  frames: FrameMode
  children: ReactNode
  /** Camera distance and field of view; the default frames a ~3-unit object. */
  distance?: number
  fov?: number
}

/**
 * A transparent canvas with soft studio light for the metal specimens.
 * The reflections come from Lightformers (rendered locally, nothing downloaded),
 * so polished brass and chrome have something to mirror.
 */
export default function Stage({ frames, children, distance = 7, fov = 30 }: Props) {
  return (
    <Canvas
      frameloop={frames}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, distance], fov }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 5, 4]} intensity={1.4} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.6} position={[0, 5, -3]} rotation-x={Math.PI / 2} scale={[12, 3, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[-6, 1, 1]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1} position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer form="ring" intensity={1.6} color="#e8d3a0" position={[0, 0, 8]} scale={4} />
      </Environment>
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  )
}
