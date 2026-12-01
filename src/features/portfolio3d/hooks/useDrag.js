import { useCallback, useEffect, useRef, useState } from 'react'

// Pointer dragging. `bounds` (ref to an element) limits the position to its area.
export function useDrag(initial, { onDragEnd, bounds } = {}) {
  const [position, setPosition] = useState(initial)
  const offset = useRef(null)
  const frame = useRef(null)
  const next = useRef(position)
  const stop = useRef(() => {})

  const startDrag = useCallback(
    (e) => {
      if (e.button !== 0) return
      offset.current = { x: e.clientX - next.current.x, y: e.clientY - next.current.y }

      const move = (ev) => {
        let x = ev.clientX - offset.current.x
        let y = ev.clientY - offset.current.y
        if (bounds?.current) {
          const rect = bounds.current.getBoundingClientRect()
          x = Math.max(0, Math.min(x, rect.width - 1))
          y = Math.max(0, Math.min(y, rect.height - 1))
        }
        next.current = { x, y }
        // At most one setState per frame
        frame.current ??= requestAnimationFrame(() => {
          frame.current = null
          setPosition(next.current)
        })
      }
      const up = () => {
        stop.current()
        onDragEnd?.(next.current)
      }
      stop.current = () => {
        window.removeEventListener('pointermove', move)
        window.removeEventListener('pointerup', up)
      }
      window.addEventListener('pointermove', move)
      window.addEventListener('pointerup', up)
    },
    [bounds, onDragEnd],
  )

  useEffect(
    () => () => {
      stop.current()
      if (frame.current) cancelAnimationFrame(frame.current)
    },
    [],
  )

  return { position, startDrag }
}
