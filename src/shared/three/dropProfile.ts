import { Vector2 } from 'three'

/**
 * The brand droplet as a lathe profile (x = radius, y = height), from the bottom pole to the tip.
 * A round base of radius `r` that narrows to a point `tip` units above its centre.
 */
export function dropProfile(r = 0.62, tip = 1.35, steps = 48) {
  const points: Vector2[] = []
  // Round lower part: from the bottom pole up to where the sides start to close in.
  const turn = Math.PI * 0.62
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * turn
    points.push(new Vector2(r * Math.sin(a), -r * Math.cos(a)))
  }
  // Tapering shoulder up to the tip, a smooth quadratic from the last point.
  const start = points[points.length - 1]
  for (let i = 1; i <= steps; i++) {
    const t = i / steps
    const x = start.x * (1 - t) ** 1.6
    const y = start.y + (tip - start.y) * (1 - (1 - t) ** 1.25)
    points.push(new Vector2(Math.max(x, 0.0001), y))
  }
  return points
}
