import { BOUNDS, OBSTACLES } from '../config/room.js'

// Does a circle of radius `radius` at (x, z) hit the walls or any furniture?
export function isBlocked(x, z, radius) {
  if (x < BOUNDS.minX + radius || x > BOUNDS.maxX - radius) return true
  if (z < BOUNDS.minZ + radius || z > BOUNDS.maxZ - radius) return true
  return OBSTACLES.some(
    (o) => x > o.minX - radius && x < o.maxX + radius && z > o.minZ - radius && z < o.maxZ + radius,
  )
}
