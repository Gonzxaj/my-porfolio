// Personal data comes from src/data/profile.ts (same as the site). Contact values
// come from the same env vars as the site's Contact section (see `env.schema` in astro.config.mjs).
import { profile } from '../../../data/profile.ts'
import { LANG } from './lang.js'
import { CONTACT_EMAIL, CONTACT_LOCATION, GITHUB_URL, LINKEDIN_URL } from 'astro:env/client'

// `icon`: name in components/common/AppIcon.jsx
const LINKS = [
  { id: 'github', label: 'GitHub', url: GITHUB_URL, icon: 'GitHub', color: '#e5e7eb' },
  { id: 'linkedin', label: 'LinkedIn', url: LINKEDIN_URL, icon: 'LinkedIn', color: '#0A66C2' },
  { id: 'dockerhub', label: 'Docker Hub', url: 'https://hub.docker.com/u/gonzxa', icon: 'Docker', color: '#1D63ED' },
]

const { fullName, role, description, aboutParagraphs } = profile[LANG]

export const PROFILE = {
  name: fullName,
  role,
  location: CONTACT_LOCATION,
  email: CONTACT_EMAIL,
  about: [description, ...aboutParagraphs],
  // Links without a configured URL are hidden
  links: LINKS.filter((link) => link.url),
}
