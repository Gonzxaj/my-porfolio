import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { SECTIONS } from '../../content/sections.js'
import { nearestSection, sectionFootprints } from '../../utils/proximity.js'

// Calls `onChange(key | null)` when `targetRef` (the character) enters or leaves the reach of a section.
export default function ProximityWatcher({ targetRef, onChange }) {
  const scene = useThree((s) => s.scene)
  const footprints = useRef(null)
  const last = useRef(null)

  useFrame(() => {
    const t = targetRef.current
    if (!t) return
    footprints.current ??= sectionFootprints(scene, SECTIONS)
    if (!footprints.current) return

    const near = nearestSection(t.position.x, t.position.z, footprints.current)
    if (near === last.current) return
    last.current = near
    onChange(near)
  })

  return null
}
