import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { FOCUS } from '../../config/camera.js'
import { findScreen, screenPose } from '../../utils/cameraPose.js'

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2) // easeInOutCubic
const offset = new THREE.Vector3()
const fromDir = new THREE.Vector3()
const toDir = new THREE.Vector3()

// `clearance` = how far in front of the target is visible before clipping with the near plane.
// In the normal view nothing is clipped (clearance = camera distance).
function currentPose(camera, controls) {
  const position = camera.position.clone()
  const target = controls.target.clone()
  return { position, target, zoom: camera.zoom, clearance: position.distanceTo(target), near: camera.near }
}

// Moves the camera head-on to the screen of node `focus` and returns it
// to where it was when `focus` goes back to null. Calls `onDone` when each trip ends.
export default function CameraRig({ focus, onDone }) {
  const { camera, scene, size, controls } = useThree()
  const anim = useRef(null)
  const saved = useRef(null)

  useEffect(() => {
    if (!controls) return
    let to
    if (focus) {
      const screen = findScreen(scene, focus)
      if (!screen) {
        onDone?.()
        return
      }
      saved.current ??= currentPose(camera, controls)
      to = screenPose(screen, size)
    } else if (saved.current) {
      to = saved.current
      saved.current = null
    } else return

    controls.enabled = false
    const from = currentPose(camera, controls)
    if (!focus) from.clearance = FOCUS.clearance // returning: starts clipped as it was left
    anim.current = { from, to, t: 0, release: !focus }
    // `size` and `onDone` do not trigger a new trip
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus, controls, camera, scene])

  useFrame((_, delta) => {
    const a = anim.current
    if (!a) return
    a.t = Math.min(1, a.t + Math.min(delta, 0.1) / FOCUS.duration) // a slow frame does not skip the animation
    const k = ease(a.t)

    // Interpolate direction and distance separately: the camera orbits instead of cutting in a straight line
    controls.target.lerpVectors(a.from.target, a.to.target, k)
    fromDir.subVectors(a.from.position, a.from.target)
    toDir.subVectors(a.to.position, a.to.target)
    const dist = THREE.MathUtils.lerp(fromDir.length(), toDir.length(), k)
    offset.lerpVectors(fromDir.normalize(), toDir.normalize(), k).normalize().multiplyScalar(dist)
    camera.position.copy(controls.target).add(offset)
    camera.lookAt(controls.target)
    camera.zoom = THREE.MathUtils.lerp(a.from.zoom, a.to.zoom, k)

    // Whatever is left between the camera and the screen (chair, character) is progressively clipped with the near plane.
    // Logarithmic interpolation: the clipping is only noticeable near the end of the trip.
    const clearance = Math.exp(THREE.MathUtils.lerp(Math.log(a.from.clearance), Math.log(a.to.clearance), k))
    camera.near = Math.max(a.to.near ?? 0.1, dist - clearance)
    camera.updateProjectionMatrix()

    if (a.t < 1) return
    anim.current = null
    if (a.release) {
      camera.near = a.to.near
      camera.updateProjectionMatrix()
      controls.enabled = true
      controls.update()
    }
    onDone?.()
  })

  return null
}
