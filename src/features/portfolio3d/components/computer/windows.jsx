import { FOLDERS, PROJECT_BY_ID } from '../../content/desktop.js'
import FolderView from './views/FolderView.jsx'
import PersonalProjectView from './views/PersonalProjectView.jsx'
import WorkProjectView from './views/WorkProjectView.jsx'

// Which window matches each id ('folder:work', 'work:arbitt', 'personal:go-data', ...)
export function windowMeta(id) {
  const [kind, key] = id.split(':')
  if (kind === 'folder') {
    const f = FOLDERS[key]
    return { title: f.title, color: f.color, width: 560, height: 400 }
  }
  const item = PROJECT_BY_ID[id]
  return { title: item.title, color: item.color, width: 720, height: 540 }
}

export function WindowContent({ id, onOpen }) {
  const [kind, key] = id.split(':')
  if (kind === 'folder') return <FolderView items={FOLDERS[key].items} onOpen={onOpen} />
  const { project } = PROJECT_BY_ID[id]
  return kind === 'work' ? <WorkProjectView project={project} /> : <PersonalProjectView project={project} />
}
