import * as THREE from 'three'

// Same wallpaper as the PC desktop (components/computer/Wallpaper.jsx): gradient plus three waves.
function drawWallpaper(ctx, w, h) {
  const bg = ctx.createLinearGradient(0, 0, w, h)
  bg.addColorStop(0, '#0b1020')
  bg.addColorStop(0.55, '#141a3a')
  bg.addColorStop(1, '#1b1040')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  ctx.save()
  ctx.scale(w / 1920, h / 1080) // waves are designed on a 1920x1080 canvas
  const waves = [
    ['rgba(79,70,229,0.55)', 640, 520, 780, 660, 480, 600],
    ['rgba(8,145,178,0.45)', 760, 660, 900, 780, 640, 740],
    ['rgba(236,72,153,0.3)', 890, 810, 1000, 900, 800, 880],
  ]
  for (const [color, y, c1, c2, mid, c3, end] of waves) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.bezierCurveTo(320, c1, 620, c2, 980, mid)
    ctx.bezierCurveTo(1300, mid - 120, 1600, c3, 1920, end)
    ctx.lineTo(1920, 1080)
    ctx.lineTo(0, 1080)
    ctx.closePath()
    ctx.fill()
  }
  ctx.restore()
}

// Draws a screen's content on a canvas. With `wallpaper: true` it only draws the wallpaper.
export function makeScreenTexture(conf, aspect) {
  const { lines: raw, accent = '#fff', mono = false } = conf
  const lines = raw.filter(Boolean)
  const h = 512
  const w = Math.round(h * aspect)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  if (conf.wallpaper) {
    drawWallpaper(ctx, w, h)
    return finishTexture(canvas)
  }

  const bg = ctx.createLinearGradient(0, 0, w, h)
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

  return finishTexture(canvas)
}

function finishTexture(canvas) {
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
