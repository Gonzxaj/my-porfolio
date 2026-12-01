import { useState } from 'react'
import { Power, Search } from 'lucide-react'
import AppIcon from '../common/AppIcon.jsx'

// items = [{ id, title, subtitle, icon, color }]
export default function StartMenu({ items, onOpen, onPower }) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const results = q ? items.filter((p) => `${p.title} ${p.subtitle ?? ''}`.toLowerCase().includes(q)) : items

  return (
    <div
      className="absolute bottom-14 left-2 w-80 max-w-[calc(100vw-16px)] rounded-2xl bg-[#1c1c1c]/95 backdrop-blur-2xl border border-white/10 shadow-2xl p-4 z-[10001] pc-pop"
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div className="flex items-center gap-2 mb-4 px-2">
        <Search size={16} className="text-gray-500" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && results[0] && onOpen(results[0].id)}
          className="flex-1 bg-transparent text-sm text-gray-200 placeholder:text-gray-500 outline-none"
          placeholder="Buscar proyectos..."
        />
      </div>

      <div className="space-y-1 max-h-72 overflow-y-auto">
        {results.map((p) => (
          <button
            key={p.id}
            onClick={() => onOpen(p.id)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/10 transition-colors text-left"
          >
            <span className="w-8 h-8 rounded-lg grid place-items-center shrink-0" style={{ backgroundColor: `${p.color}20` }}>
              <AppIcon name={p.icon} size={16} style={{ color: p.color }} />
            </span>
            <div className="min-w-0">
              <p className="text-sm text-gray-200 truncate">{p.title}</p>
              {p.subtitle && <p className="text-xs text-gray-500 truncate">{p.subtitle}</p>}
            </div>
          </button>
        ))}
        {results.length === 0 && <p className="px-3 py-2 text-sm text-gray-500">Sin resultados</p>}
      </div>

      <div className="border-t border-white/10 mt-3 pt-3 flex items-center justify-end px-2">
        <button onClick={onPower} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
          <Power size={16} /> Apagar
        </button>
      </div>
    </div>
  )
}
