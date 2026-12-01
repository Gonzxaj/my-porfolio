import { useDrag } from '../../hooks/useDrag.js'
import AppIcon from '../common/AppIcon.jsx'

// Draggable icon. Double click = open; right click = `onContextMenu` (if passed).
export default function DesktopIcon({ item, initial, selected, onSelect, onOpen, onContextMenu, title, bounds }) {
  const { position, startDrag } = useDrag(initial, { bounds })

  return (
    <div
      className="absolute flex flex-col items-center gap-1 w-20 select-none"
      style={{ left: position.x, top: position.y }}
      title={title}
      onPointerDown={(e) => {
        e.stopPropagation() // otherwise the desktop deselects
        onSelect()
        startDrag(e)
      }}
      onDoubleClick={onOpen}
      onContextMenu={
        onContextMenu &&
        ((e) => {
          e.preventDefault()
          onContextMenu()
        })
      }
    >
      <div
        className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-150 ${
          selected ? 'bg-white/20 ring-2 ring-white/40' : 'hover:bg-white/10'
        }`}
        style={{ backgroundColor: selected ? `${item.color}30` : undefined }}
      >
        <AppIcon name={item.icon} size={32} style={{ color: item.color }} />
      </div>
      <span
        className={`text-xs text-center leading-tight px-1 rounded transition-colors ${
          selected ? 'text-white bg-blue-500/80' : 'text-white drop-shadow-md'
        }`}
        style={{ textShadow: selected ? undefined : '0 1px 3px rgba(0,0,0,0.8)' }}
      >
        {item.title}
      </span>
    </div>
  )
}
