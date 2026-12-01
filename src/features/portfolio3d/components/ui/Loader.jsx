import { useProgress } from '@react-three/drei'

// Loading overlay (outside the Canvas: drei's <Html> clashes with React 19 on unmount)
export default function Loader() {
  const { active, progress } = useProgress()
  if (!active) return null
  return <div className="p3d-loader">{progress.toFixed(0)}%</div>
}
