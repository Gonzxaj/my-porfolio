import { Clock } from 'lucide-react'
import { useClock } from '../../hooks/useClock.js'
import StartLogo from './StartLogo.jsx'

// `tasks` = [{ id, title, color }] of the open windows
export default function Taskbar({ tasks, activeId, onTaskClick, onStartClick, onShowDesktop }) {
  const now = useClock()

  return (
    <div
      className="absolute bottom-0 left-0 right-0 h-12 bg-[#1a1a1a]/90 backdrop-blur-xl border-t border-white/10 flex items-center px-2 gap-1 z-[10000]"
      onPointerDown={(e) => e.stopPropagation()}
    >
      <button
        className="flex items-center gap-2 h-9 px-3 rounded-lg hover:bg-white/10 transition-colors text-gray-200 text-sm font-medium"
        onClick={onStartClick}
      >
        <StartLogo />
        Inicio
      </button>

      <div className="w-px h-6 bg-white/10 mx-1" />

      {/* Open windows */}
      <div className="flex items-center gap-1 flex-1 overflow-x-auto">
        {tasks.map((t) => (
          <button
            key={t.id}
            onClick={() => onTaskClick(t.id)}
            className={`flex items-center gap-2 h-9 px-3 rounded-lg transition-colors text-sm min-w-0 max-w-[200px] ${
              activeId === t.id ? 'bg-white/15 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: t.color }} />
            <span className="truncate">{t.title}</span>
          </button>
        ))}
      </div>

      {/* System tray */}
      {/* Right margin leaves room for the power-off button (ComputerScreen) */}
      <div className="flex items-center gap-3 pl-3 pr-12 text-gray-300 text-xs">
        <button onClick={onShowDesktop} className="hover:text-white transition-colors" title="Mostrar escritorio">
          <Clock size={16} />
        </button>
        <span className="tabular-nums">{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        <span className="tabular-nums hidden sm:inline">
          {now.toLocaleDateString([], { month: '2-digit', day: '2-digit', year: '2-digit' })}
        </span>
      </div>
    </div>
  )
}
