import { useEffect, useRef } from 'react'

// Runs `handler` each time any of `keys` is pressed (e.key values, e.g. 'Escape' or ['e', 'E']).
// Ignored while typing in an input.
export function useKeyPress(keys, handler) {
  const saved = useRef(handler)
  saved.current = handler
  const list = [].concat(keys).join('|')

  useEffect(() => {
    const accepted = list.split('|')
    const onKey = (e) => {
      if (!accepted.includes(e.key) || e.repeat) return
      if (e.target.closest?.('input, textarea, [contenteditable]') && e.key !== 'Escape') return
      saved.current(e)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [list])
}
