import * as THREE from 'three'

// Floor rectangle (x/z) occupied by each section, from its .glb nodes
// (`area`: name prefixes; if absent, the exact `nodes`).
export function sectionFootprints(scene, sections) {
  const box = new THREE.Box3()
  const result = []
  for (const [key, s] of Object.entries(sections)) {
    if (!s.reach) continue
    box.makeEmpty()
    const prefixes = s.area ?? s.nodes
    scene.traverse((o) => {
      if (s.area ? prefixes.some((p) => o.name.startsWith(p)) : prefixes.includes(o.name)) box.expandByObject(o)
    })
    if (box.isEmpty()) return null // the room has not loaded yet
    result.push({ key, reach: s.reach, minX: box.min.x, maxX: box.max.x, minZ: box.min.z, maxZ: box.max.z })
  }
  return result
}

// Floor distance from (x, z) to the rectangle (0 if inside)
export function distanceToFootprint(x, z, f) {
  const dx = Math.max(f.minX - x, 0, x - f.maxX)
  const dz = Math.max(f.minZ - z, 0, z - f.maxZ)
  return Math.hypot(dx, dz)
}

// The nearest section within its `reach`, or null
export function nearestSection(x, z, footprints) {
  let best = null
  let bestDist = Infinity
  for (const f of footprints) {
    const d = distanceToFootprint(x, z, f)
    if (d <= f.reach && d < bestDist) {
      best = f.key
      bestDist = d
    }
  }
  return best
}
