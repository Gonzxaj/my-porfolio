import { JOBS } from '../../../content/index.js'
import BulletList from '../../common/BulletList.jsx'
import TechList from '../../common/TechList.jsx'

// Timeline, most recent job first
export default function ExperiencePanel() {
  return (
    <ol className="relative border-l border-white/10 ml-1 space-y-6">
      {[...JOBS].reverse().map((job) => (
        <li key={job.company + job.period} className="pl-5 relative">
          <span
            className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full ${job.current ? 'bg-emerald-400' : 'bg-gray-500'}`}
          />
          <p className="text-gray-100 font-medium leading-snug">{job.role}</p>
          <p className="text-sm text-gray-400">
            {job.company} · {job.modality}
          </p>
          <p className="text-xs text-gray-500 mb-2">{job.period}</p>
          <p className="text-sm">{job.summary}</p>
          <details className="mt-2 group">
            <summary className="text-xs text-amber-300/80 cursor-pointer select-none hover:text-amber-200">
              Ver responsabilidades
            </summary>
            <BulletList items={job.responsibilities} className="mt-2" />
          </details>
          <TechList items={job.technologies} className="mt-3" />
        </li>
      ))}
    </ol>
  )
}
