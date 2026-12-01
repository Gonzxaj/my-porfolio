import { useCallback, useEffect, useRef } from 'react'

// Returns `play(name)`, which crossfades from the current animation. Starts with `initial`.
export function useAnimationPlayer(actions, { initial, fade = 0.25 } = {}) {
  const current = useRef(null)

  const play = useCallback(
    (name) => {
      const next = actions[name]
      if (!next || next === current.current) return
      next.reset().setEffectiveWeight(1).play()
      if (current.current) current.current.crossFadeTo(next, fade, false)
      current.current = next
    },
    [actions, fade],
  )

  useEffect(() => {
    if (initial) play(initial)
    return () => {
      current.current = null
    }
  }, [play, initial])

  return play
}
