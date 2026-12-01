import * as THREE from 'three'
import { FOCUS, TARGET } from '../config/camera.js'

const box = new THREE.Box3()
const roomCenter = new THREE.Vector3(...TARGET)

// Finds the *_SCREEN mesh inside the .glb node `name`
export function findScreen(scene, name) {
  const node = scene.getObjectByName(name)
  let screen = null
  node?.traverse((o) => {
    if (!screen && o.isMesh && o.name.endsWith('_SCREEN')) screen = o
  })
  return screen
}

// Orthographic camera pose head-on to the screen, with a zoom that makes it fill the viewport.
// Assumes vertical screens: the normal is the thinnest horizontal axis of the bounding box.
export function screenPose(screen, viewport) {
  box.setFromObject(screen)
  const center = box.getCenter(new THREE.Vector3())
  const size = box.getSize(new THREE.Vector3())

  const axis = size.x < size.z ? 'x' : 'z'
  const width = axis === 'x' ? size.z : size.x
  const normal = new THREE.Vector3()
  normal[axis] = Math.sign(roomCenter[axis] - center[axis]) || 1 // toward the inside of the room

  const zoom = Math.max(viewport.width / width, viewport.height / size.y) * FOCUS.overscan
  return {
    position: center.clone().addScaledVector(normal, FOCUS.distance),
    target: center,
    zoom,
    clearance: FOCUS.clearance,
  }
}
