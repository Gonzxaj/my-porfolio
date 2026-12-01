import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { BACKGROUND } from '../../config/camera.js'
import IsoCamera from './IsoCamera.jsx'
import CameraControls from './CameraControls.jsx'
import CameraRig from './CameraRig.jsx'
import Lights from './Lights.jsx'
import ProximityWatcher from './ProximityWatcher.jsx'
import Room from '../models/Room.jsx'
import Person from '../models/Person.jsx'

// The whole 3D scene.
// - focus: .glb node whose screen the camera travels to (or null)
// - onHover: section under the cursor (or null)
// - onNearChange: section the character is near (or null)
export default function Experience({ onSelect, onHover, focus, onFocusDone, onNearChange, interactive = true }) {
  const person = useRef()

  return (
    <Canvas shadows="percentage" dpr={[1, 2]}>
      <color attach="background" args={[BACKGROUND]} />
      <IsoCamera />
      <Lights />
      <Suspense fallback={null}>
        <Room onSelect={onSelect} onHover={onHover} interactive={interactive} />
        <Person controllable={interactive} bodyRef={person} />
      </Suspense>
      <CameraControls />
      <CameraRig focus={focus} onDone={onFocusDone} />
      <ProximityWatcher targetRef={person} onChange={onNearChange} />
    </Canvas>
  )
}
