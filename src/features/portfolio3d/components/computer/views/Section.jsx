// Titled block inside a project view
export default function Section({ title, children, show = true }) {
  if (!show) return null
  return (
    <section className="mt-6">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">{title}</h3>
      {children}
    </section>
  )
}
