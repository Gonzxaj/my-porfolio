import { LIGHT_SCALE } from '../config/room.js'

export function enableShadows(mesh) {
  mesh.castShadow = true
  mesh.receiveShadow = true
}

// Lights exported from Blender ("Unitless" mode): LIGHT_SUN, LIGHT_DESK_LAMP, LIGHT_PENDANT
export function setupLight(light) {
  light.intensity *= LIGHT_SCALE[light.type] ?? 1
  if (!light.isDirectionalLight) return
  light.castShadow = true
  light.shadow.mapSize.set(2048, 2048)
  Object.assign(light.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 0.1, far: 60 })
  light.shadow.bias = -0.0005
  light.shadow.normalBias = 0.02
  light.shadow.camera.updateProjectionMatrix()
}

// Returns the first ancestor (including the object itself) whose name is in `names`.
export function findNamedAncestor(obj, names) {
  for (let o = obj; o; o = o.parent) {
    if (names.includes(o.name)) return o.name
  }
  return null
}
