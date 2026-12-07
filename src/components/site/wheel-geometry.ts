// Geometry for the photo wheel: rounded annular sectors with constant-width gaps.
// Angles are in degrees, measured clockwise from 12 o'clock.

export const VB = 1000
export const C = VB / 2

const rad = (deg: number) => (deg * Math.PI) / 180
const r2 = (n: number) => Math.round(n * 100) / 100 // stable strings for SSR hydration

/** Point at radius r on the ray at angle a, shifted d units perpendicular (clockwise positive). */
export function pt(r: number, a: number, d = 0): [number, number] {
  const ux = Math.sin(rad(a))
  const uy = -Math.cos(rad(a))
  const nx = Math.cos(rad(a))
  const ny = Math.sin(rad(a))
  return [r2(C + r * ux + d * nx), r2(C + r * uy + d * ny)]
}

/** Unit direction of angle a, scaled by k (used for the hover "pop"). */
export function dir(a: number, k: number): [number, number] {
  return [r2(Math.sin(rad(a)) * k), r2(-Math.cos(rad(a)) * k)]
}

/**
 * Rounded annular sector between angles a0..a1, radii ri..ro,
 * with a gap of `gap` units between neighbours and corner radius rc.
 */
export function petalPath(a0: number, a1: number, ri: number, ro: number, gap: number, rc: number) {
  const g = gap / 2
  const dOut = (rc / ro) * (180 / Math.PI) // angular size of the corner on the outer arc
  const dIn = (rc / ri) * (180 / Math.PI)
  // angular offset that the perpendicular gap takes at each radius
  const gOut = (Math.asin(g / ro) * 180) / Math.PI
  const gIn = (Math.asin(g / ri) * 180) / Math.PI

  const s1 = pt(ri + rc, a0, g) // start edge, near inner
  const s2 = pt(ro - rc, a0, g) // start edge, near outer
  const cOS = pt(ro, a0, g) // outer-start corner
  const o1 = pt(ro, a0 + gOut + dOut)
  const o2 = pt(ro, a1 - gOut - dOut)
  const cOE = pt(ro, a1, -g)
  const e2 = pt(ro - rc, a1, -g)
  const e1 = pt(ri + rc, a1, -g)
  const cIE = pt(ri, a1, -g)
  const i2 = pt(ri, a1 - gIn - dIn)
  const i1 = pt(ri, a0 + gIn + dIn)
  const cIS = pt(ri, a0, g)
  const large = a1 - a0 > 180 ? 1 : 0

  return [
    `M${s1}`,
    `L${s2}`,
    `Q${cOS} ${o1}`,
    `A${ro} ${ro} 0 ${large} 1 ${o2}`,
    `Q${cOE} ${e2}`,
    `L${e1}`,
    `Q${cIE} ${i2}`,
    `A${ri} ${ri} 0 ${large} 0 ${i1}`,
    `Q${cIS} ${s1}`,
    "Z",
  ].join(" ")
}
