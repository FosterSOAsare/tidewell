import type { RefObject } from 'react'
import { Canvas } from '@react-three/fiber'
import type { MotionValue } from 'motion/react'
import { NoToneMapping } from 'three'
import { WaterSurface, type WaterPalette } from './WaterSurface'

type Props = {
  palette: WaterPalette
  pointer: { x: MotionValue<number>; y: MotionValue<number> }
  impactAt: RefObject<number | null>
  /** Pause rendering when the section is off screen. */
  active: boolean
}

/** A WebGL pool seen in perspective. Default export so it can be lazy-loaded (three.js stays out of the main bundle). */
export default function WaterCanvas({ palette, pointer, impactAt, active }: Props) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [0, 2.3, 6.2], fov: 38, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance', toneMapping: NoToneMapping }}
      onCreated={({ camera, gl }) => {
        camera.lookAt(0, -0.35, 0)
        gl.setClearColor(palette.base)
      }}
      style={{ pointerEvents: 'none' }}
    >
      <WaterSurface palette={palette} pointer={pointer} impactAt={impactAt} />
    </Canvas>
  )
}
