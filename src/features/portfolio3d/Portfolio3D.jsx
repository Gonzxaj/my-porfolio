import { useState } from 'react'
import './portfolio3d.css'
import Experience from './components/scene/Experience.jsx'
import ComputerScreen from './components/computer/ComputerScreen.jsx'
import HoverTooltip from './components/ui/HoverTooltip.jsx'
import Hint from './components/ui/Hint.jsx'
import InteractToast from './components/ui/InteractToast.jsx'
import Loader from './components/ui/Loader.jsx'
import Panel from './components/ui/Panel.jsx'
import { PANELS } from './components/ui/panels/index.js'
import { SECTIONS } from './content/sections.js'
import { useFocusMode } from './hooks/useFocusMode.js'
import { useKeyPress } from './hooks/useKeyPress.js'

export default function Portfolio3D() {
  const [section, setSection] = useState(null) // panel abierto
  const [hovered, setHovered] = useState(null) // section under the cursor
  const [nearby, setNearby] = useState(null) // sección cerca del personaje
  const pc = useFocusMode()
  const inRoom = pc.phase === 'room'

  const select = (key) => {
    setSection(null)
    if (SECTIONS[key].app) pc.enter(key)
    else setSection(key)
  }

  useKeyPress('Escape', () => (inRoom ? setSection(null) : pc.leave()))
  useKeyPress(['e', 'E'], () => inRoom && nearby && select(nearby))

  const ActivePanel = section && PANELS[SECTIONS[section].panel]
  const showToast = inRoom && nearby && nearby !== section

  return (
    <div className="portfolio3d-root">
      <Experience
        onSelect={select}
        focus={pc.cameraFocus && SECTIONS[pc.cameraFocus].focus}
        onFocusDone={pc.cameraDone}
        onHover={setHovered}
        onNearChange={setNearby}
        interactive={inRoom}
      />
      <Loader />
      {inRoom && hovered && hovered !== section && <HoverTooltip section={SECTIONS[hovered]} />}

      {inRoom && <Hint>Flechas para caminar · Acercate a algo o hacé click para verlo</Hint>}
      {showToast && <InteractToast title={SECTIONS[nearby].title} onActivate={() => select(nearby)} />}

      {ActivePanel && (
        <Panel title={SECTIONS[section].title} onClose={() => setSection(null)}>
          <ActivePanel />
        </Panel>
      )}

      {(pc.phase === 'screen' || pc.phase === 'closing') && (
        <ComputerScreen closing={pc.phase === 'closing'} onExit={pc.leave} onClosed={pc.screenClosed} />
      )}
    </div>
  )
}
