// SVG path builders for the clockwork graphics. Gears are centred on (0, 0)
// with the middle of one tooth pointing along +x, so two gears mesh whenever
// their angles satisfy meshAngle().

const TAU = Math.PI * 2
const pt = (r, a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`

export const pitchRadius = (teeth, module) => (teeth * module) / 2

export function gearOutline(teeth, module) {
  const pitch = TAU / teeth
  const r = pitchRadius(teeth, module)
  const tip = r + module * 0.95
  const root = r - module * 1.15
  let d = ''
  for (let i = 0; i < teeth; i++) {
    const a = i * pitch
    d += `${i ? 'L' : 'M'}${pt(root, a - pitch * 0.27)}`
    d += `L${pt(r, a - pitch * 0.22)}`
    d += `Q${pt(tip, a - pitch * 0.17)} ${pt(tip, a - pitch * 0.05)}`
    d += `L${pt(tip, a + pitch * 0.05)}`
    d += `Q${pt(tip, a + pitch * 0.17)} ${pt(r, a + pitch * 0.22)}`
    d += `L${pt(root, a + pitch * 0.27)}`
  }
  return `${d}Z`
}

// Windows between the spokes; used with fill-rule="evenodd" to cut them out.
export function spokeWindows(count, inner, outer, width) {
  let d = ''
  for (let i = 0; i < count; i++) {
    const from = (i * TAU) / count
    const to = ((i + 1) * TAU) / count
    const gi = Math.asin(width / 2 / inner)
    const go = Math.asin(width / 2 / outer)
    d += `M${pt(inner, from + gi)}L${pt(outer, from + go)}`
    d += `A${outer} ${outer} 0 0 1 ${pt(outer, to - go)}`
    d += `L${pt(inner, to - gi)}A${inner} ${inner} 0 0 0 ${pt(inner, from + gi)}Z`
  }
  return d
}

export function wheelPath(teeth, module, { spokes = 5, rim = 7, hub = 12, spokeWidth = 6 } = {}) {
  const inner = pitchRadius(teeth, module) - module * 1.15 - rim
  return gearOutline(teeth, module) + spokeWindows(spokes, hub, inner, spokeWidth)
}

// Angle (degrees) of a driven gear so its gaps line up with the driver's teeth.
// `direction` is the angle from the driver's centre to the driven gear's centre.
export const meshAngle = (driverAngle, driverTeeth, drivenTeeth, direction) =>
  direction + 180 - (driverTeeth / drivenTeeth) * (driverAngle - direction) + 180 / drivenTeeth

// Inner edge of a ring gear: teeth point towards the centre, one along +x.
// Append to an outer outline and fill with evenodd to get the ring.
export function internalTeeth(teeth, module) {
  const pitch = TAU / teeth
  const r = pitchRadius(teeth, module)
  const tip = r - module * 0.95
  const root = r + module * 1.15
  let d = ''
  for (let i = 0; i < teeth; i++) {
    const a = i * pitch
    d += `${i ? 'L' : 'M'}${pt(root, a - pitch * 0.27)}L${pt(tip, a - pitch * 0.12)}`
    d += `L${pt(tip, a + pitch * 0.12)}L${pt(root, a + pitch * 0.27)}`
  }
  return `${d}Z`
}

// A gear with teeth on part of its rim only, centred on +x. The bare part
// sits below the root circle, so it turns without touching its neighbour.
export function sectorGear(teeth, module, kept) {
  const pitch = TAU / teeth
  const r = pitchRadius(teeth, module)
  const tip = r + module * 0.95
  const root = r - module * 1.15
  const start = -((kept - 1) / 2) * pitch
  let d = ''
  for (let i = 0; i < kept; i++) {
    const a = start + i * pitch
    d += `${i ? 'L' : 'M'}${pt(root, a - pitch * 0.27)}L${pt(r, a - pitch * 0.22)}L${pt(tip, a - pitch * 0.1)}`
    d += `L${pt(tip, a + pitch * 0.1)}L${pt(r, a + pitch * 0.22)}L${pt(root, a + pitch * 0.27)}`
  }
  const end = -start + pitch * 0.27
  return `${d}A${root} ${root} 0 1 1 ${pt(root, -end)}Z`
}
