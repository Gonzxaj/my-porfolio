// Fine-tuning of the .glb lights by type (1 = as they come from Blender)
export const LIGHT_SCALE = { DirectionalLight: 2.5, PointLight: 1.5 }

export const HOVER = { color: '#ffb347', intensity: 0.35 }

// Floor and furniture bounds (x/z in three.js coordinates) so they are not walked through
export const FLOOR_Y = 0.074
export const BOUNDS = { minX: -5.8, maxX: 5.64, minZ: -3.76, maxZ: 3.8 }
export const OBSTACLES = [
  { name: 'BED', minX: -5.84, maxX: -3.86, minZ: -3.72, maxZ: 0.48 },
  { name: 'LIBRARIES', minX: -3.56, maxX: 0.71, minZ: -3.75, maxZ: -3.13 },
  { name: 'DESK', minX: 4.0, maxX: 5.76, minZ: -2.31, maxZ: 2.77 },
  { name: 'CHAIR', minX: 1.93, maxX: 3.59, minZ: -0.43, maxZ: 1.22 },
]
