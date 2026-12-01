import { Box, Briefcase, Database, FileCode, Folder, FolderGit2, Gamepad2, Globe, Home, Mail, Terminal } from 'lucide-react'
import { Docker, GitHub, LinkedIn } from './BrandIcons.jsx'

// Icons by name (importing all of lucide adds hundreds of KB to the bundle).
// To add one: import it and add it here.
const ICONS = { Box, Briefcase, Database, FileCode, Folder, FolderGit2, Gamepad2, Globe, Home, Mail, Terminal, Docker, GitHub, LinkedIn }

export default function AppIcon({ name, size = 48, ...props }) {
  const Icon = ICONS[name] ?? Folder
  return <Icon size={size} {...props} />
}
