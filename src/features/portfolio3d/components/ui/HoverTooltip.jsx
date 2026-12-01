import { useEffect, useRef } from 'react'

// Tooltip that follows the cursor while it hovers something interactive.
// `section` is { title, description } or null.
export default function HoverTooltip({ section }) {
  const ref = useRef(null)

  useEffect(() => {
    const move = (e) => {
      if (!ref.current) return
      ref.current.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 18}px)`
      ref.current.style.visibility = 'visible'
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  if (!section) return null
  return (
    <div ref={ref} className="p3d-tooltip" style={{ visibility: 'hidden' }}>
      <strong>{section.title}</strong>
      <span>{section.description}</span>
      <em>Click para abrir</em>
    </div>
  )
}
