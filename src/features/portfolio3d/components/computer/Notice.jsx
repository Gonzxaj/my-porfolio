import { Check } from 'lucide-react'

// Temporary notice at the top center of the desktop
export default function Notice({ notice }) {
  if (!notice) return null
  return (
    <div
      key={notice.id}
      className="absolute top-4 left-1/2 -translate-x-1/2 z-[10002] flex items-center gap-2 px-4 py-2 rounded-full bg-[#1c1c1c]/95 border border-white/10 text-sm text-gray-200 shadow-2xl pc-pop"
    >
      <Check size={14} className="text-emerald-400" /> {notice.text}
    </div>
  )
}
