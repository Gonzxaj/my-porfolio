import BulletList from '../../common/BulletList.jsx'
import TechList from '../../common/TechList.jsx'
import CodeBlock from './CodeBlock.jsx'
import DataTable from './DataTable.jsx'
import ProjectLinks from './ProjectLinks.jsx'
import Section from './Section.jsx'

// Personal project (content/personalProjects.ts)
export default function PersonalProjectView({ project: p }) {
  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-4">
        {p.logo && <img src={p.logo} alt="" className="w-12 h-12 rounded-xl object-cover" />}
        <div className="min-w-0">
          <h2 className="text-lg font-semibold text-white">{p.title}</h2>
          <p className="text-sm text-gray-400">{p.tagline}</p>
        </div>
      </div>
      {[p.status ?? []].flat().map((status) => (
        <span key={status} className="inline-block text-[11px] px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 mb-3 mr-1.5">{status}</span>
      ))}
      {p.description.map((d) => (
        <p key={d} className="text-sm leading-relaxed text-gray-300 mb-2">
          {d}
        </p>
      ))}

      <Section title="Destacado" show={p.highlights?.length > 0}>
        <BulletList items={p.highlights} />
      </Section>
      <Section title="Arquitectura" show={p.architecture?.length > 0}>
        <BulletList items={p.architecture} />
      </Section>
      <Section title="Cómo levantarlo" show={p.quickStart?.length > 0}>
        {p.quickStart?.map((c) => (
          <CodeBlock key={c.label} label={c.label} code={c.code} />
        ))}
      </Section>
      <Section title="Puertos" show={p.ports?.length > 0}>
        <DataTable
          columns={[{ key: 'port', label: 'Puerto', mono: true }, { key: 'protocol', label: 'Protocolo' }, { key: 'purpose', label: 'Uso' }]}
          rows={p.ports}
        />
      </Section>
      <Section title="Volúmenes" show={p.volumes?.length > 0}>
        <DataTable columns={[{ key: 'path', label: 'Ruta', mono: true }, { key: 'purpose', label: 'Uso' }]} rows={p.volumes} />
      </Section>
      <Section title="Variables de entorno" show={p.envVars?.length > 0}>
        <DataTable
          columns={[{ key: 'name', label: 'Variable', mono: true }, { key: 'value', label: 'Default', mono: true }, { key: 'purpose', label: 'Uso' }]}
          rows={p.envVars}
        />
      </Section>
      <Section title="Tecnologías">
        <TechList items={p.technologies} />
      </Section>
      <ProjectLinks links={p.links} />
    </div>
  )
}
