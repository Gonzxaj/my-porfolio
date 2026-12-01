// Side panel: title + free content
export default function Panel({ title, onClose, children }) {
  return (
    <aside className="p3d-panel">
      <button className="p3d-close" onClick={onClose} aria-label="Cerrar">×</button>
      <h2>{title}</h2>
      <div className="p3d-panel-body">{children}</div>
    </aside>
  )
}
