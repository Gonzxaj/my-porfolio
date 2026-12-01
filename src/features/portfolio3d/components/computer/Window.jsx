import { useState } from 'react'
import { Minus, Square, X } from 'lucide-react'
import { useDrag } from '../../hooks/useDrag.js'

const TASKBAR = 48

// Each new window appears slightly offset so they do not overlap exactly, without leaving the screen
function randomStart(width, height) {
  const maxX = Math.max(8, window.innerWidth - width - 8)
  const maxY = Math.max(8, window.innerHeight - TASKBAR - height - 8)
  return { x: Math.min(maxX, 120 + Math.random() * 120), y: Math.min(maxY, 60 + Math.random() * 60) }
}

function TitleButton({ onClick, danger, children }) {
  return (
    <button
      className={`w-7 h-6 flex items-center justify-center rounded text-gray-400 transition-colors ${
        danger ? 'hover:bg-red-500 hover:text-white' : 'hover:bg-white/10'
      }`}
      onPointerDown={(e) => e.stopPropagation()} // so the drag does not start
      onClick={onClick}
    >
      {children}
    </button>
  )
}

// Generic draggable window, with minimize / maximize / close
export default function Window({ title, color, width = 520, height = 380, zIndex, onClose, onFocus, onMinimize, bounds, children }) {
  const [initial] = useState(() => randomStart(width, height))
  const { position, startDrag } = useDrag(initial, { bounds })
  const [maximized, setMaximized] = useState(false)

  const style = maximized
    ? { left: 0, top: 0, width: '100%', height: `calc(100% - ${TASKBAR}px)`, zIndex }
    : {
        left: position.x,
        top: position.y,
        width: `min(${width}px, calc(100vw - 16px))`,
        height: `min(${height}px, calc(100vh - ${TASKBAR + 16}px))`,
        zIndex,
      }

  return (
    <div
      className="absolute flex flex-col rounded-lg overflow-hidden shadow-2xl border border-white/10 bg-[#1c1c1c] pc-window"
      style={style}
      onPointerDown={(e) => {
        e.stopPropagation()
        onFocus()
      }}
    >
      {/* Title bar */}
      <div
        className="flex items-center justify-between h-9 px-3 shrink-0 bg-linear-to-r from-[#2a2a2a] to-[#242424] cursor-grab active:cursor-grabbing select-none border-b border-white/5"
        onPointerDown={(e) => !maximized && startDrag(e)}
        onDoubleClick={() => setMaximized((m) => !m)}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-3 h-3 rounded-sm shrink-0" style={{ backgroundColor: color }} />
          <span className="text-sm text-gray-200 font-medium truncate">{title}</span>
        </div>
        <div className="flex items-center gap-1">
          <TitleButton onClick={onMinimize}>
            <Minus size={14} />
          </TitleButton>
          <TitleButton onClick={() => setMaximized((m) => !m)}>
            <Square size={11} />
          </TitleButton>
          <TitleButton onClick={onClose} danger>
            <X size={14} />
          </TitleButton>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto text-gray-300 select-text">{children}</div>
    </div>
  )
}
