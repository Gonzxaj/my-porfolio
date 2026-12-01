import { X } from 'lucide-react'
import Desktop from './Desktop.jsx'
import './computer.css'

// Full-screen PC with a CRT-style power on / off animation.
// When it finishes powering off (`closing`) it calls `onClosed`.
export default function ComputerScreen({ closing, onExit, onClosed }) {
  return (
    <div
      className={`pc-screen ${closing ? 'pc-screen--off' : 'pc-screen--on'}`}
      onAnimationEnd={(e) => closing && e.target === e.currentTarget && onClosed()}
    >
      <Desktop onPower={onExit} />
      <button className="pc-exit" onClick={onExit} aria-label="Salir de la PC" title="Salir (Esc)">
        <X size={18} />
      </button>
    </div>
  )
}
