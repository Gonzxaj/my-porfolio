import { useEffect, useMemo, useState } from 'react'
import { useGLTF } from '@react-three/drei'
import { MODELS, DRACO } from '../../config/assets.js'
import { NODE_SECTION, SECTIONS } from '../../content/sections.js'
import { useHoverHighlight } from '../../hooks/useHoverHighlight.js'
import { makeScreenMaterial } from '../../utils/screenTexture.js'
import { enableShadows, findNamedAncestor, setupLight } from '../../utils/sceneSetup.js'

const NODES = Object.keys(NODE_SECTION)
const nodeOf = (obj) => findNamedAncestor(obj, NODES)
const sectionOf = (obj) => NODE_SECTION[nodeOf(obj)] ?? null

export default function Room({ onSelect, onHover, interactive = true }) {
  const { scene } = useGLTF(MODELS.room, DRACO)
  const [hovered, setHovered] = useState(null)

  // One-time scene setup. Returns { section: [mesh, ...] }
  const sectionMeshes = useMemo(() => {
    const map = {}
    scene.traverse((o) => {
      if (o.isLight) setupLight(o)
      if (!o.isMesh) return
      enableShadows(o)

      const node = nodeOf(o)
      if (!node) return
      const section = NODE_SECTION[node]
      // Own material so it can be highlighted without affecting other objects that share it
      o.material = o.material.clone()
      ;(map[section] ||= []).push(o)

      // Screens: content drawn on canvas
      const screen = SECTIONS[section].screens?.[node]
      if (screen && o.name.endsWith('_SCREEN')) o.material = makeScreenMaterial(o, screen)
    })
    return map
  }, [scene])

  useEffect(() => {
    if (!interactive) setHovered(null)
  }, [interactive])

  useHoverHighlight(sectionMeshes, hovered)
  useEffect(() => onHover?.(hovered), [hovered, onHover])

  return (
    <primitive
      object={scene}
      onPointerMove={(e) => {
        e.stopPropagation()
        if (interactive) setHovered(sectionOf(e.object))
      }}
      onPointerOut={() => setHovered(null)}
      onClick={(e) => {
        e.stopPropagation()
        const s = interactive && sectionOf(e.object)
        if (s) onSelect(s)
      }}
    />
  )
}

useGLTF.preload(MODELS.room, DRACO)
