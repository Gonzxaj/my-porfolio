import * as THREE from 'three'

// Draws a screen's content on a canvas.
export function makeScreenTexture({ lines: raw, accent = '#fff', mono = false }, aspect) {
  const lines = raw.filter(Boolean)
  const h = 512
  const w = Math.round(h * aspect)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  const bg = ctx.createLinearGradient(0, 0, w, h)
  // Same colors as the PC wallpaper (components/computer/Wallpaper.jsx)
  bg.addColorStop(0, '#0b1020')
  bg.addColorStop(0.55, '#141a3a')
  bg.addColorStop(1, '#1b1040')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  const font = (px) => `${mono ? '' : 'bold '}${px}px ${mono ? 'ui-monospace, monospace' : 'system-ui, sans-serif'}`
  // Font size: all lines fit in height and the longest in width
  let size = Math.round(h / (lines.length + 2))
  ctx.font = font(size)
  const widest = Math.max(...lines.map((l) => ctx.measureText(l).width))
  size = Math.floor(size * Math.min(1, (w * 0.84) / widest))
  ctx.font = font(size)
  ctx.textBaseline = 'middle'
  ctx.textAlign = mono ? 'left' : 'center'
  lines.forEach((line, i) => {
    const isCommand = mono && /^[$>]/.test(line)
    ctx.fillStyle = i === 0 || isCommand ? accent : mono ? '#cbd5e1' : '#e5e7eb'
    const y = (h / (lines.length + 1)) * (i + 1)
    ctx.fillText(line, mono ? w * 0.08 : w / 2, y)
  })

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.flipY = false // the glTF UVs already come oriented
  return tex
}

// Material with the drawn content, fitted to the screen mesh's aspect ratio.
export function makeScreenMaterial(mesh, conf) {
  mesh.geometry.computeBoundingBox()
  const s = new THREE.Vector3()
  mesh.geometry.boundingBox.getSize(s)
  const width = Math.max(s.x, s.z) // in Blender the screens face -X
  const aspect = width / s.y || 16 / 9
  return new THREE.MeshBasicMaterial({ map: makeScreenTexture(conf, aspect), toneMapped: false })
}
