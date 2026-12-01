// Technology chips ({ name }[])
export default function TechList({ items, className = '' }) {
  if (!items?.length) return null
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((t) => (
        <span key={t.name} className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/5 text-gray-300">
          {t.name}
        </span>
      ))}
    </div>
  )
}
