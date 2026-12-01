import { DESKTOP_ITEMS } from './desktop.js'
import { JOBS, PERSONAL_PROJECTS, PROFILE, WORK_PROJECTS } from './index.js'

// Lugares interactivos de la habitación.
// - nodes: nombres de los objetos padre en el .glb que pertenecen a la sección
// - screens: qué dibujar en cada pantalla (*_SCREEN) de esos nodos
// - panel: panel lateral que se abre (components/ui/panels)
// - app + focus: en vez de panel, la cámara entra a la pantalla `focus` y abre la app
// - reach: distancia a la que aparece el aviso "E para ver" al caminar (sin reach = solo click)
// - area: prefijos de nodos que definen dónde se mide esa distancia (default: nodes)

const current = JOBS.find((j) => j.current)
// Icons shown on the PC screens' miniature desktop
const icons = DESKTOP_ITEMS.map(({ title, color }) => ({ title, color }))
const recent = [...PERSONAL_PROJECTS, ...WORK_PROJECTS].map((p) => p.slug)

export const SECTIONS = {
  about: {
    title: 'Sobre mí',
    nodes: ['TV'],
    panel: 'about',
    screens: {
      TV: { lines: ['HOLA 👋', PROFILE.role.toUpperCase(), current ? `@ ${current.company}` : ''], accent: '#ffcc00' },
    },
  },
  computer: {
    title: 'Mi PC',
    nodes: ['MONITOR_01', 'MONITOR_02', 'LAPTOP'],
    app: 'computer',
    focus: 'MONITOR_01',
    area: ['DESK_TABLE_TOP', 'CHAIR_PART_'], // la silla está delante: que cuente estar al lado
    reach: 0.9,
    screens: {
      MONITOR_01: {
        lines: ['$ ls proyectos/', ...recent.slice(0, 4).map((t) => `  ${t}`), '$ _'],
        accent: '#4ade80',
        mono: true,
        desktop: { windowTitle: 'Terminal', icons },
      },
      MONITOR_02: {
        lines: ['$ git log --oneline', ...PERSONAL_PROJECTS.map((p) => `feat: ${p.slug}`), 'feat: portfolio-3d'],
        accent: '#60a5fa',
        mono: true,
        desktop: { windowTitle: 'Terminal', icons },
      },
      LAPTOP: {
        lines: ['CONTACTO', 'github.com/Gonzxaj', 'click para entrar'],
        accent: '#f472b6',
        desktop: { windowTitle: 'Contacto', icons },
      },
    },
  },
  skills: {
    title: 'Skills',
    nodes: ['LIBRARY_SKILLS'],
    panel: 'skills',
    reach: 1.6,
  },
  experience: {
    title: 'Experiencia',
    nodes: ['LIBRARY_EXPERIENCES'],
    panel: 'experience',
    reach: 1.6,
  },
}

// Nodo del .glb → clave de sección
export const NODE_SECTION = Object.fromEntries(
  Object.entries(SECTIONS).flatMap(([key, s]) => s.nodes.map((node) => [node, key])),
)
