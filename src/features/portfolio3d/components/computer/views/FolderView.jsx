import AppIcon from '../../common/AppIcon.jsx'

// Folder contents: project grid, click to open
export default function FolderView({ items, onOpen }) {
  return (
    <div className="p-4 grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-2">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onOpen(item.id)}
          className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/5 transition-colors text-center"
        >
          <span
            className="w-12 h-12 rounded-xl grid place-items-center overflow-hidden"
            style={{ backgroundColor: `${item.color}20` }}
          >
            {item.logo ? (
              <img src={item.logo} alt="" className="w-full h-full object-cover" />
            ) : (
              <AppIcon name={item.icon} size={24} style={{ color: item.color }} />
            )}
          </span>
          <span className="text-sm text-gray-200 leading-tight">{item.title}</span>
          <span className="text-xs text-gray-500 leading-snug line-clamp-2">{item.subtitle}</span>
        </button>
      ))}
    </div>
  )
}
