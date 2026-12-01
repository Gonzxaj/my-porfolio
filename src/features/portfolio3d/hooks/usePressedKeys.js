import { useEffect, useRef } from 'react'

// Keeps a Set (in a ref, no re-renders) with the `codes` keys that are pressed.
// With `enabled = false` it listens to nothing (arrows work normally again, e.g. in inputs).
export function usePressedKeys(codes, enabled = true) {
  const pressed = useRef(new Set())

  useEffect(() => {
    if (!enabled) return
    const down = (e) => {
      if (!codes.includes(e.code)) return
      e.preventDefault()
      pressed.current.add(e.code)
    }
    const up = (e) => pressed.current.delete(e.code)
    const clear = () => pressed.current.clear()
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', clear)
    return () => {
      clear()
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', clear)
    }
  }, [codes, enabled])

  return pressed
}
