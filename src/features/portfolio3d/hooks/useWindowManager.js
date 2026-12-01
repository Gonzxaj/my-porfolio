import { useCallback, useRef, useState } from 'react'

// Open desktop windows: order (zIndex), minimized, and which one is active.
export function useWindowManager() {
  const [windows, setWindows] = useState([]) // [{ id, zIndex, minimized }]
  const [activeId, setActiveId] = useState(null)
  const top = useRef(100)

  const patch = (id, changes) => setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, ...changes } : w)))

  const focus = useCallback((id) => {
    const zIndex = ++top.current
    setWindows((ws) =>
      ws.some((w) => w.id === id)
        ? ws.map((w) => (w.id === id ? { ...w, zIndex, minimized: false } : w))
        : [...ws, { id, zIndex, minimized: false }],
    )
    setActiveId(id)
  }, [])

  const close = useCallback((id) => {
    setWindows((ws) => ws.filter((w) => w.id !== id))
    setActiveId((a) => (a === id ? null : a))
  }, [])

  const minimize = useCallback((id) => {
    patch(id, { minimized: true })
    setActiveId((a) => (a === id ? null : a))
  }, [])

  // Taskbar click: if it is in front it is minimized, otherwise it is brought to front
  const toggle = useCallback(
    (id) => {
      const w = windows.find((x) => x.id === id)
      if (w && activeId === id && !w.minimized) minimize(id)
      else focus(id)
    },
    [windows, activeId, minimize, focus],
  )

  const minimizeAll = useCallback(() => {
    setWindows((ws) => ws.map((w) => ({ ...w, minimized: true })))
    setActiveId(null)
  }, [])

  return { windows, activeId, open: focus, focus, close, minimize, toggle, minimizeAll }
}
