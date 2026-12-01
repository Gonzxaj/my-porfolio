import { useMemo, useRef, useState } from 'react'
import { DESKTOP_GRID, DESKTOP_ITEMS, PROJECT_ITEMS } from '../../content/desktop.js'
import { useNotice } from '../../hooks/useNotice.js'
import { useWindowManager } from '../../hooks/useWindowManager.js'
import { copyText } from '../../utils/clipboard.js'
import DesktopIcon from './DesktopIcon.jsx'
import Notice from './Notice.jsx'
import StartMenu from './StartMenu.jsx'
import Taskbar from './Taskbar.jsx'
import Wallpaper from './Wallpaper.jsx'
import Window from './Window.jsx'
import { WindowContent, windowMeta } from './windows.jsx'

// Icons in columns, top to bottom, according to the available height
function gridPositions(count) {
  const { x, y, colWidth, rowHeight } = DESKTOP_GRID
  const rows = Math.max(1, Math.floor((window.innerHeight - 48 - y) / rowHeight))
  return Array.from({ length: count }, (_, i) => ({ x: x + Math.floor(i / rows) * colWidth, y: y + (i % rows) * rowHeight }))
}

// PC desktop: project folders, contact, windows, start menu and taskbar.
export default function Desktop({ onPower }) {
  const [selectedId, setSelectedId] = useState(null)
  const [startOpen, setStartOpen] = useState(false)
  const [notice, showNotice] = useNotice()
  const wm = useWindowManager()
  const area = useRef(null)
  const positions = useMemo(() => gridPositions(DESKTOP_ITEMS.length), [])

  const open = (id) => {
    wm.open(id)
    setStartOpen(false)
  }

  const copyEmail = async (email) => {
    if (await copyText(email)) showNotice(`Email copiado: ${email}`)
  }

  // What each icon type does (content/desktop.js)
  const actions = (item) => {
    switch (item.type) {
      case 'email':
        return {
          onOpen: () => (window.location.href = `mailto:${item.value}`),
          onContextMenu: () => copyEmail(item.value),
          title: `${item.value}\nDoble click: escribir · Click derecho: copiar`,
        }
      case 'link':
        return { onOpen: () => window.open(item.url, '_blank', 'noopener'), title: item.url }
      default:
        return { onOpen: () => open(item.id) }
    }
  }

  return (
    <div className="absolute inset-0 overflow-hidden select-none font-sans">
      <Wallpaper />

      {/* Desktop area */}
      <div
        ref={area}
        className="absolute inset-0 bottom-12"
        onPointerDown={() => {
          setSelectedId(null)
          setStartOpen(false)
        }}
      >
        {DESKTOP_ITEMS.map((item, i) => (
          <DesktopIcon
            key={item.id}
            item={item}
            initial={positions[i]}
            selected={selectedId === item.id}
            onSelect={() => setSelectedId(item.id)}
            bounds={area}
            {...actions(item)}
          />
        ))}

        {wm.windows
          .filter((w) => !w.minimized)
          .map((w) => (
            <Window
              key={w.id}
              {...windowMeta(w.id)}
              zIndex={w.zIndex}
              onFocus={() => wm.focus(w.id)}
              onMinimize={() => wm.minimize(w.id)}
              onClose={() => wm.close(w.id)}
              bounds={area}
            >
              <WindowContent id={w.id} onOpen={open} />
            </Window>
          ))}
      </div>

      <Notice notice={notice} />
      {startOpen && <StartMenu items={PROJECT_ITEMS} onOpen={open} onPower={onPower} />}

      <Taskbar
        tasks={wm.windows.map((w) => ({ id: w.id, ...windowMeta(w.id) }))}
        activeId={wm.activeId}
        onTaskClick={wm.toggle}
        onStartClick={() => setStartOpen((s) => !s)}
        onShowDesktop={wm.minimizeAll}
      />
    </div>
  )
}
