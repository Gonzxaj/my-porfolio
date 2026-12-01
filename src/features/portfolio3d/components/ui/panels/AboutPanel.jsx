import { PROFILE } from '../../../content/index.js'
import AppIcon from '../../common/AppIcon.jsx'

export default function AboutPanel() {
  return (
    <>
      <p className="text-gray-200 font-medium">{PROFILE.role}</p>
      <p className="text-xs text-gray-500 mb-3">{PROFILE.location}</p>
      {PROFILE.about.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <div className="flex gap-2 mt-4">
        {PROFILE.links.map((l) => (
          <a
            key={l.id}
            href={l.url}
            target="_blank"
            rel="noreferrer"
            title={l.label}
            className="w-9 h-9 grid place-items-center rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
          >
            <AppIcon name={l.icon} size={18} />
          </a>
        ))}
      </div>
    </>
  )
}
