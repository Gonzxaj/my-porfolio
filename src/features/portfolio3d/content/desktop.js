import { PERSONAL_PROJECTS, PROFILE, WORK_PROJECTS } from './index.js'

// Lo que hay en el escritorio de la PC.
// Ids de ventana: 'folder:<clave>' para carpetas, '<kind>:<slug>' para proyectos.

const PALETTE = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#EC4899', '#84CC16']
const color = (i) => PALETTE[i % PALETTE.length]

export const FOLDERS = {
  work: {
    title: 'Proyectos',
    icon: 'Briefcase',
    color: '#3B82F6',
    items: WORK_PROJECTS.map((p, i) => ({
      id: `work:${p.slug}`,
      kind: 'work',
      title: p.title,
      subtitle: p.role,
      icon: 'FileCode',
      color: color(i),
      project: p,
    })),
  },
  personal: {
    title: 'Personales',
    icon: 'FolderGit2',
    color: '#F59E0B',
    items: PERSONAL_PROJECTS.map((p, i) => ({
      id: `personal:${p.slug}`,
      kind: 'personal',
      title: p.title,
      subtitle: p.tagline,
      icon: 'Terminal',
      logo: p.logo,
      color: color(i + 4),
      project: p,
    })),
  },
}

export const PROJECT_ITEMS = [...FOLDERS.work.items, ...FOLDERS.personal.items]
export const PROJECT_BY_ID = Object.fromEntries(PROJECT_ITEMS.map((p) => [p.id, p]))

// type: 'window' abre una ventana, 'email' (doble click = mail, click derecho = copiar), 'link' abre una pestaña
export const DESKTOP_ITEMS = [
  ...Object.entries(FOLDERS).map(([key, f]) => ({ id: `folder:${key}`, type: 'window', title: f.title, icon: f.icon, color: f.color })),
  { id: 'email', type: 'email', title: 'Email', icon: 'Mail', color: '#EC4899', value: PROFILE.email },
  ...PROFILE.links.map((l) => ({ id: l.id, type: 'link', title: l.label, icon: l.icon, color: l.color, url: l.url })),
]

export const DESKTOP_GRID = { x: 16, y: 16, colWidth: 96, rowHeight: 100 }
