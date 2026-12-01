import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { usePressedKeys } from './usePressedKeys.js'
import { isBlocked } from '../utils/collision.js'

const UP = new THREE.Vector3(0, 1, 0)
const dir = new THREE.Vector3()
const view = new THREE.Vector3()

// Moves `ref` across the floor with the `keys` keys ({ code: [x, z] }), relative to the camera.
// Calls `onMove(moving)` every frame so the component picks the animation.
export function useKeyboardMovement(ref, { keys, speed, turn, radius, onMove, enabled = true }) {
  const codes = useMemo(() => Object.keys(keys), [keys])
  const pressed = usePressedKeys(codes, enabled)

  useFrame(({ camera }, delta) => {
    const g = ref.current
    if (!g) return
    delta = Math.min(delta, 0.1)

    let x = 0
    let z = 0
    for (const code of pressed.current) {
      x += keys[code][0]
      z += keys[code][1]
    }
    dir.set(x, 0, z)

    if (dir.lengthSq() === 0) {
      onMove?.(false)
      return
    }

    // Arrows relative to the camera: "up" = toward the back of the screen
    camera.getWorldDirection(view)
    dir.normalize().applyAxisAngle(UP, Math.atan2(-view.x, -view.z))

    // Move per axis to slide against walls and furniture instead of stopping dead
    const step = speed * delta
    const nx = g.position.x + dir.x * step
    const nz = g.position.z + dir.z * step
    if (!isBlocked(nx, g.position.z, radius)) g.position.x = nx
    if (!isBlocked(g.position.x, nz, radius)) g.position.z = nz

    // Turn smoothly toward where it walks (the model faces +Z)
    let diff = Math.atan2(dir.x, dir.z) - g.rotation.y
    diff = Math.atan2(Math.sin(diff), Math.cos(diff))
    g.rotation.y += diff * Math.min(1, turn * delta)

    onMove?.(true)
  })
}
