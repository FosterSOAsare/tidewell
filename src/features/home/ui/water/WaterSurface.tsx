import { useEffect, useMemo, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import type { MotionValue } from 'motion/react'
import { Color, Plane, ShaderMaterial, Vector2, Vector3 } from 'three'
import { WATER_FRAGMENT, WATER_VERTEX } from '../../lib/waterShader'

export type WaterPalette = {
  /** Surface colour; the far water fades into it, so match the section background. */
  base: string
  /** Fresnel sheen at grazing angles. */
  sheen: string
  /** Specular glints on the ring crests. */
  glint: string
  /** [base brightness, slope contrast] multiplied into `base`. */
  shade: [number, number]
}

type Props = {
  palette: WaterPalette
  /** Pointer over the section, -1 → 1 on each axis (y down). */
  pointer: { x: MotionValue<number>; y: MotionValue<number> }
  /** performance.now() / 1000 when the drop landed, or null before. */
  impactAt: RefObject<number | null>
}

const SURFACE = new Plane(new Vector3(0, 1, 0), 0)

/** The pool: a finely divided plane, displaced and lit in the shader. */
export function WaterSurface({ palette, pointer, impactAt }: Props) {
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: WATER_VERTEX,
        fragmentShader: WATER_FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uImpact: { value: -1 },
          uPointer: { value: new Vector2(0, 0) },
          uBase: { value: new Color() },
          uSheen: { value: new Color() },
          uGlint: { value: new Color() },
          uShade: { value: new Vector2() },
        },
      }),
    [],
  )

  useEffect(() => {
    const u = material.uniforms
    u.uBase.value.set(palette.base)
    u.uSheen.value.set(palette.sheen)
    u.uGlint.value.set(palette.glint)
    u.uShade.value.set(...palette.shade)
  }, [material, palette])

  useEffect(() => () => material.dispose(), [material])

  const scratch = useMemo(() => ({ ndc: new Vector2(), hit: new Vector3(), target: new Vector2() }), [])

  useFrame((state, delta) => {
    const u = material.uniforms
    u.uTime.value += Math.min(delta, 0.05)
    u.uImpact.value = impactAt.current === null ? -1 : performance.now() / 1000 - impactAt.current

    // Where the pointer meets the water, in the plane's own coordinates.
    scratch.ndc.set(pointer.x.get(), -pointer.y.get())
    state.raycaster.setFromCamera(scratch.ndc, state.camera)
    if (state.raycaster.ray.intersectPlane(SURFACE, scratch.hit)) {
      scratch.target.set(scratch.hit.x, -scratch.hit.z)
      u.uPointer.value.lerp(scratch.target, 0.08)
    }
  })

  return (
    <mesh rotation-x={-Math.PI / 2} material={material}>
      <planeGeometry args={[42, 42, 320, 320]} />
    </mesh>
  )
}
