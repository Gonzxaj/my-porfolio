import { SKILLS } from '../../../content/index.js'

// Most used = more prominent chip
export default function SkillsPanel() {
  const max = SKILLS[0]?.uses ?? 1
  return (
    <>
      <p className="text-xs text-gray-500 mb-3">Tecnologías que usé en trabajos y proyectos.</p>
      <div className="flex flex-wrap gap-2">
        {SKILLS.map((s) => (
          <span
            key={s.name}
            className="px-2.5 py-1 rounded-md border text-sm"
            style={{
              borderColor: `rgba(255,179,71,${0.15 + (s.uses / max) * 0.5})`,
              background: `rgba(255,179,71,${(s.uses / max) * 0.18})`,
              color: s.uses / max > 0.5 ? '#fff' : '#cbd5e1',
            }}
            title={`${s.uses} ${s.uses === 1 ? 'proyecto' : 'proyectos'}`}
          >
            {s.name}
          </span>
        ))}
      </div>
    </>
  )
}
