// Notice at the bottom center when the character is near something interactive
export default function InteractToast({ title, onActivate }) {
  if (!title) return null
  return (
    <button key={title} className="p3d-interact-toast" onClick={onActivate}>
      <kbd>E</kbd>
      <span>
        o click para ver <strong>{title}</strong>
      </span>
    </button>
  )
}
