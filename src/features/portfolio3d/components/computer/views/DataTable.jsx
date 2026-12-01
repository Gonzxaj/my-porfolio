// Simple table. columns = [{ key, label, mono? }]
export default function DataTable({ columns, rows }) {
  if (!rows?.length) return null
  return (
    <div className="overflow-x-auto rounded-lg border border-white/5">
      <table className="w-full text-sm">
        <thead className="bg-white/5 text-gray-400 text-xs">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="text-left font-medium px-3 py-2">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-white/5">
              {columns.map((c) => (
                <td key={c.key} className={`px-3 py-2 align-top ${c.mono ? 'font-mono text-xs text-emerald-300' : 'text-gray-400'}`}>
                  {row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
