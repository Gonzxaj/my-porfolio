import { Lock } from 'lucide-react'
import BulletList from '../../common/BulletList.jsx'
import TechList from '../../common/TechList.jsx'
import DataTable from './DataTable.jsx'
import ProjectLinks from './ProjectLinks.jsx'
import Section from './Section.jsx'

// Work project (content/projects.ts)
export default function WorkProjectView({ project: p }) {
  const links = [
    p.url && { label: 'Ver sitio', url: p.url, kind: 'external' },
    p.repo && { label: 'Ver repositorio', url: p.repo, kind: 'github' },
  ].filter(Boolean)

  return (
    <div className="p-6">
      <div className="flex flex-wrap items-center gap-2 mb-1">
        <h2 className="text-lg font-semibold text-white">{p.title}</h2>
        {p.current && <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300">En curso</span>}
        {p.confidential && (
          <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-white/5 text-gray-400">
            <Lock size={10} /> Repo privado
          </span>
        )}
      </div>
      <p className="text-sm text-gray-400 mb-4">{p.role}</p>
      <p className="text-sm leading-relaxed text-gray-300">{p.summary}</p>

      <Section title="Qué hice" show={p.responsibilities?.length > 0}>
        <BulletList items={p.responsibilities} />
      </Section>
      <Section title="Arquitectura" show={p.architecture?.length > 0}>
        <BulletList items={p.architecture} />
      </Section>
      <Section title="Diagrama" show={!!p.diagram}>
        <pre className="p-3 text-xs rounded-lg bg-black/30 overflow-x-auto">{p.diagram}</pre>
      </Section>
      <Section title="Stack" show={p.stackTable?.length > 0}>
        <DataTable columns={[{ key: 'category', label: 'Área' }, { key: 'tech', label: 'Tecnología' }]} rows={p.stackTable} />
      </Section>
      <Section title="Tecnologías">
        <TechList items={p.technologies} />
      </Section>
      <ProjectLinks links={links} />
    </div>
  )
}
