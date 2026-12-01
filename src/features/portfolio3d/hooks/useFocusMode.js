import { useCallback, useState } from 'react'

// State of "entering a screen":
// room → entering (camera travels) → screen (app open) → closing (app powers off) → returning (camera comes back) → room
export function useFocusMode() {
  const [focus, setFocus] = useState(null)
  const [phase, setPhase] = useState('room')

  const enter = useCallback((key) => {
    setFocus(key)
    setPhase('entering')
  }, [])
  const leave = useCallback(() => setPhase((p) => (p === 'screen' ? 'closing' : p)), [])
  const screenClosed = useCallback(() => setPhase('returning'), [])
  const cameraDone = useCallback(
    () => setPhase((p) => ({ entering: 'screen', returning: 'room' })[p] ?? p),
    [],
  )

  // The camera looks at the screen while the app is on (or powering on / off)
  const cameraFocus = ['entering', 'screen', 'closing'].includes(phase) ? focus : null

  return { focus, phase, cameraFocus, enter, leave, screenClosed, cameraDone }
}
