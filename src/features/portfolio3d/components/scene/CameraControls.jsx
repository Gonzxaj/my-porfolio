import { OrbitControls } from '@react-three/drei'
import { TARGET, ORBIT } from '../../config/camera.js'

export default function CameraControls() {
  return <OrbitControls makeDefault target={TARGET} enablePan={false} enableDamping {...ORBIT} />
}
