import { useThree } from '@react-three/fiber'
import { OrthographicCamera } from '@react-three/drei'
import { CAM_POS, FRAME } from '../../config/camera.js'

// Orthographic camera that adjusts zoom so FRAME always fits on screen
export default function IsoCamera() {
  const { size } = useThree()
  const zoom = Math.min(size.width / FRAME.w, size.height / FRAME.h) * 0.95
  return <OrthographicCamera makeDefault position={CAM_POS} zoom={zoom} near={0.1} far={200} />
}
