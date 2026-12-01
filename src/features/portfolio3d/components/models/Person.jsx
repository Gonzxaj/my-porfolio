import { useEffect, useRef } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'
import { MODELS, DRACO } from '../../config/assets.js'
import { SCALE, SPEED, TURN, FADE, RADIUS, START, START_ROTATION, MOVE_KEYS } from '../../config/person.js'
import { useAnimationPlayer } from '../../hooks/useAnimationPlayer.js'
import { useKeyboardMovement } from '../../hooks/useKeyboardMovement.js'
import { enableShadows } from '../../utils/sceneSetup.js'

// Character controlled with the arrows (.glb animations: 'idle' and 'walk')
// `bodyRef` (optional) receives the group so others can read the character's position
export default function Person({ controllable = true, bodyRef }) {
  const localRef = useRef()
  const group = bodyRef ?? localRef
  const { scene, animations } = useGLTF(MODELS.person, DRACO)
  const { actions } = useAnimations(animations, group)
  const play = useAnimationPlayer(actions, { initial: 'idle', fade: FADE })

  useEffect(() => {
    scene.traverse((o) => {
      if (!o.isMesh) return
      enableShadows(o)
      o.frustumCulled = false // the bounding box does not follow the animation
      o.raycast = () => null // so it does not interfere with the room's hover
    })
  }, [scene])

  useKeyboardMovement(group, {
    keys: MOVE_KEYS,
    speed: SPEED,
    turn: TURN,
    radius: RADIUS,
    enabled: controllable,
    onMove: (moving) => play(moving ? 'walk' : 'idle'),
  })

  return (
    <group ref={group} position={START} rotation={START_ROTATION} scale={SCALE}>
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload(MODELS.person, DRACO)
