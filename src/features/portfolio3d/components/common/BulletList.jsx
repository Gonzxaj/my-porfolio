export default function BulletList({ items, className = '' }) {
  if (!items?.length) return null
  return (
    <ul className={`space-y-1.5 text-sm leading-relaxed text-gray-400 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="mt-2 w-1 h-1 rounded-full bg-gray-500 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
