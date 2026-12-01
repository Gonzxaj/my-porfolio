import { ExternalLink } from 'lucide-react'
import { Docker, GitHub } from '../../common/BrandIcons.jsx'

const KIND_ICON = { github: GitHub, dockerhub: Docker, external: ExternalLink }

// links = [{ label, url, kind }]
export default function ProjectLinks({ links }) {
  if (!links?.length) return null
  return (
    <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/5">
      {links.map((l) => {
        const Icon = KIND_ICON[l.kind] ?? ExternalLink
        return (
          <a
            key={l.url}
            href={l.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 transition-colors"
          >
            <Icon size={14} /> {l.label}
          </a>
        )
      })}
    </div>
  )
}
