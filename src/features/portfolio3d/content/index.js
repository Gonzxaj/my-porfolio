// Single entry point for the content, already in the selected language.
// Experience and projects come from the site data (src/data): edit them there.
import { experience } from '../../../data/experience.ts'
import { projects } from '../../../data/projects.ts'
import { personalProjects } from '../../../data/personalProjects.ts'
import { slugify } from '../utils/slugify.js'
import { LANG } from './lang.js'

export { LANG }

export const JOBS = experience[LANG]
export const WORK_PROJECTS = projects[LANG].map((p) => ({ ...p, slug: p.slug ?? slugify(p.title) }))
export const PERSONAL_PROJECTS = personalProjects[LANG]

export { PROFILE } from './profile.js'
export { SKILLS } from './skills.js'
