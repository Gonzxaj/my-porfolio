import { SECTIONS } from '../../content/sections.js'

const { about, computer } = SECTIONS
const { MONITOR_01, MONITOR_02, LAPTOP } = computer.screens

// Same content the room's screens show, so the desktop matches what you saw before entering.
function Screen({ conf, className = '', mono, big }) {
  const lines = conf.lines.filter(Boolean)
  return (
    <div
      className={`rounded-xl border border-white/10 bg-[#0b1020]/70 backdrop-blur-sm px-6 py-5 shadow-2xl ${className}`}
      style={{ fontFamily: mono ? 'ui-monospace, monospace' : undefined }}
    >
      {lines.map((line, i) => {
        const highlighted = i === 0 || (mono && /^[$>]/.test(line))
        return (
          <p
            key={i}
            className={`${big ? 'text-3xl font-bold text-center my-1' : 'text-sm my-0.5 whitespace-pre'}`}
            style={{ color: highlighted ? conf.accent : mono ? '#cbd5e1' : '#e5e7eb' }}
          >
            {line}
          </p>
        )
      })}
    </div>
  )
}

// Desktop wallpaper: the room's two monitors, the TV and the laptop screen.
export default function Wallpaper() {
  return (
    <>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #0b1020 0%, #141a33 100%)' }} />
      <div className="absolute inset-0 flex items-center justify-center pl-48 pr-8 pb-12 pointer-events-none select-none">
        <div className="flex flex-col gap-5 max-w-3xl w-full opacity-90">
          <Screen conf={about.screens.TV} big className="py-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Screen conf={MONITOR_01} mono />
            <Screen conf={MONITOR_02} mono />
          </div>
          <Screen conf={LAPTOP} big className="py-6" />
        </div>
      </div>
    </>
  )
}
