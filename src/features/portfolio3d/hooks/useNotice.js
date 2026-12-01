import { useCallback, useEffect, useRef, useState } from 'react'

// Temporary message (e.g. "Email copiado"). `show(text)` displays it for `duration` ms.
export function useNotice(duration = 2200) {
  const [notice, setNotice] = useState(null)
  const timer = useRef()

  const show = useCallback(
    (text) => {
      clearTimeout(timer.current)
      setNotice({ text, id: Date.now() })
      timer.current = setTimeout(() => setNotice(null), duration)
    },
    [duration],
  )

  useEffect(() => () => clearTimeout(timer.current), [])
  return [notice, show]
}
