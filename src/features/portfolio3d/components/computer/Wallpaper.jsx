// Desktop wallpaper: layered soft waves over a dark gradient, drawn as SVG so it scales to any screen.
export default function Wallpaper() {
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wp-base" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b1020" />
          <stop offset="0.55" stopColor="#141a3a" />
          <stop offset="1" stopColor="#1b1040" />
        </linearGradient>
        <radialGradient id="wp-glow" cx="0.72" cy="0.3" r="0.55">
          <stop offset="0" stopColor="#6366f1" stopOpacity="0.55" />
          <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wp-glow-2" cx="0.2" cy="0.85" r="0.5">
          <stop offset="0" stopColor="#06b6d4" stopOpacity="0.4" />
          <stop offset="1" stopColor="#06b6d4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wp-wave-1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4f46e5" stopOpacity="0.55" />
          <stop offset="1" stopColor="#a855f7" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="wp-wave-2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0891b2" stopOpacity="0.45" />
          <stop offset="1" stopColor="#6366f1" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="wp-wave-3" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ec4899" stopOpacity="0.28" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      <rect width="1920" height="1080" fill="url(#wp-base)" />
      <rect width="1920" height="1080" fill="url(#wp-glow)" />
      <rect width="1920" height="1080" fill="url(#wp-glow-2)" />

      <path d="M0 640 C 320 520, 620 780, 980 660 S 1600 480, 1920 600 V1080 H0 Z" fill="url(#wp-wave-1)" />
      <path d="M0 760 C 380 660, 700 900, 1060 780 S 1620 640, 1920 740 V1080 H0 Z" fill="url(#wp-wave-2)" />
      <path d="M0 890 C 420 810, 760 1000, 1120 900 S 1660 800, 1920 880 V1080 H0 Z" fill="url(#wp-wave-3)" />
    </svg>
  )
}
