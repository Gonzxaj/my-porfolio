import { experience } from '../../../data/experience.ts'
import { projects } from '../../../data/projects.ts'
import { personalProjects } from '../../../data/personalProjects.ts'
import { LANG } from './lang.js'

// Skills = every technology used in experience and projects,
// sorted by how often it appears (no separate list to maintain).
function collectSkills(lang) {
  const count = new Map()
  const sources = [...experience[lang], ...projects[lang], ...personalProjects[lang]]
  for (const item of sources) {
    for (const { name } of item.technologies) count.set(name, (count.get(name) ?? 0) + 1)
  }
  return [...count].map(([name, uses]) => ({ name, uses })).sort((a, b) => b.uses - a.uses || a.name.localeCompare(b.name))
}

export const SKILLS = collectSkills(LANG)
