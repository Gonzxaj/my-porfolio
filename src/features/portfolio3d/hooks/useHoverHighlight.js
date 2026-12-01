import { useEffect } from 'react'
import { HOVER } from '../config/room.js'

// Highlights (emissive) the meshes of the `hovered` group and changes the cursor.
// `groups` is { name: [mesh, ...] }.
export function useHoverHighlight(groups, hovered) {
  useEffect(() => {
    Object.entries(groups).forEach(([name, meshes]) => {
      const active = name === hovered
      meshes.forEach((m) => {
        if (!m.material.emissive) return
        m.material.emissive.set(active ? HOVER.color : '#000000')
        m.material.emissiveIntensity = active ? HOVER.intensity : 1
      })
    })
    document.body.style.cursor = hovered ? 'pointer' : 'auto'
  }, [groups, hovered])

  useEffect(() => () => void (document.body.style.cursor = 'auto'), [])
}
