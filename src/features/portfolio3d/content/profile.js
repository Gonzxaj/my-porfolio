// Personal data and social links. Contact values come from the same env vars
// as the site's Contact section (declared in astro.config.mjs under `env.schema`).
import { CONTACT_EMAIL, CONTACT_LOCATION, GITHUB_URL, LINKEDIN_URL } from 'astro:env/client'

// `icon`: name in components/common/AppIcon.jsx
const LINKS = [
  { id: 'github', label: 'GitHub', url: GITHUB_URL, icon: 'GitHub', color: '#e5e7eb' },
  { id: 'linkedin', label: 'LinkedIn', url: LINKEDIN_URL, icon: 'LinkedIn', color: '#0A66C2' },
  { id: 'dockerhub', label: 'Docker Hub', url: 'https://hub.docker.com/u/gonzxa', icon: 'Docker', color: '#1D63ED' },
]

export const PROFILE = {
  name: 'Gonzalo Carranza',
  role: 'Full Stack Developer',
  location: CONTACT_LOCATION,
  email: CONTACT_EMAIL,
  about: [
    'Desarrollador full stack orientado al backend, especializado en Django y Go.',
    'Me gusta construir APIs robustas, automatizar infraestructura con Docker y armar herramientas self-hosted.',
  ],
  // Links without a configured URL are hidden
  links: LINKS.filter((link) => link.url),
}
