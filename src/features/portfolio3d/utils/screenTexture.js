import * as THREE from 'three'

// Draws a miniature OS desktop: wavy wallpaper, icon column, an open window with the
// screen's lines, and a taskbar. Used by the PC screens in the room.
function drawDesktop(ctx, w, h, { lines, accent, mono, windowTitle = '', icons = [] }) {
  const bg = ctx.createLinearGradient(0, 0, w, h)
  bg.addColorStop(0, '#0b1020')
  bg.addColorStop(0.55, '#141a3a')
  bg.addColorStop(1, '#1b1040')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  // Waves (designed on a 1920x1080 canvas)
  ctx.save()
  ctx.scale(w / 1920, h / 1080)
  const waves = [
    ['rgba(79,70,229,0.55)', 640, 520, 780, 660, 480, 600],
    ['rgba(8,145,178,0.45)', 760, 660, 900, 780, 640, 740],
    ['rgba(236,72,153,0.3)', 890, 810, 1000, 900, 800, 880],
  ]
  for (const [color, y, c1, c2, mid, c3, end] of waves) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.bezierCurveTo(320, c1 + 0, 620, c2, 980, mid)
    ctx.bezierCurveTo(1300, mid - 120, 1600, c3, 1920, end)
    ctx.lineTo(1920, 1080)
    ctx.lineTo(0, 1080)
    ctx.closePath()
    ctx.fill()
  }
  ctx.restore()

  // Desktop icons
  const iconSize = h * 0.09
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  icons.slice(0, 5).forEach(({ title, color }, i) => {
    const x = w * 0.03
    const y = h * 0.06 + i * h * 0.165
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.roundRect(x, y, iconSize, iconSize, iconSize * 0.22)
    ctx.fill()
    ctx.fillStyle = '#e5e7eb'
    ctx.font = `${Math.round(h * 0.038)}px system-ui, sans-serif`
    ctx.fillText(title, x + iconSize / 2, y + iconSize + h * 0.012)
  })

  // Open window
  const wx = w * 0.2
  const wy = h * 0.08
  const ww = w * 0.76
  const wh = h * 0.74
  const bar = h * 0.09
  ctx.fillStyle = 'rgba(11,16,32,0.94)'
  ctx.beginPath()
  ctx.roundRect(wx, wy, ww, wh, h * 0.02)
  ctx.fill()
  ctx.fillStyle = '#2a2a2a'
  ctx.beginPath()
  ctx.roundRect(wx, wy, ww, bar, [h * 0.02, h * 0.02, 0, 0])
  ctx.fill()
  ;['#ef4444', '#f59e0b', '#22c55e'].forEach((c, i) => {
    ctx.fillStyle = c
    ctx.beginPath()
    ctx.arc(wx + h * 0.045 + i * h * 0.05, wy + bar / 2, h * 0.014, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.fillStyle = '#9ca3af'
  ctx.font = `${Math.round(h * 0.04)}px system-ui, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(windowTitle, wx + ww / 2, wy + bar / 2)

  // Window content: fit all lines in the box
  const bx = wx + ww * 0.05
  const by = wy + bar
  const bw = ww * 0.9
  const bh = wh - bar
  const font = (px) => `${mono ? '' : 'bold '}${px}px ${mono ? 'ui-monospace, monospace' : 'system-ui, sans-serif'}`
  let size = Math.min(h * 0.075, bh / (lines.length + 1))
  ctx.font = font(size)
  const widest = Math.max(...lines.map((l) => ctx.measureText(l).width))
  size = Math.floor(size * Math.min(1, bw / widest))
  ctx.font = font(size)
  ctx.textAlign = mono ? 'left' : 'center'
  lines.forEach((line, i) => {
    const isCommand = mono && /^[$>]/.test(line)
    ctx.fillStyle = i === 0 || isCommand ? accent : mono ? '#cbd5e1' : '#e5e7eb'
    ctx.fillText(line, mono ? bx : bx + bw / 2, by + (bh / (lines.length + 1)) * (i + 1))
  })

  // Taskbar
  const tb = h * 0.09
  ctx.fillStyle = 'rgba(26,26,26,0.95)'
  ctx.fillRect(0, h - tb, w, tb)
  const sq = tb * 0.17
  ;['#3b82f6', '#10b981', '#f59e0b', '#ef4444'].forEach((c, i) => {
    ctx.fillStyle = c
    ctx.fillRect(w * 0.02 + (i % 2) * (sq + 2), h - tb / 2 - sq - 1 + Math.floor(i / 2) * (sq + 2), sq, sq)
  })
  ctx.fillStyle = '#e5e7eb'
  ctx.font = `${Math.round(h * 0.04)}px system-ui, sans-serif`
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText('Inicio', w * 0.02 + sq * 2 + h * 0.03, h - tb / 2)
  ctx.textAlign = 'right'
  ctx.fillText('12:00', w * 0.97, h - tb / 2)
}

// Draws a screen's content on a canvas.
export function makeScreenTexture(conf, aspect) {
  const { lines: raw, accent = '#fff', mono = false } = conf
  const lines = raw.filter(Boolean)
  const h = 512
  const w = Math.round(h * aspect)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  if (conf.desktop) {
    drawDesktop(ctx, w, h, { lines, accent, mono, ...conf.desktop })
    return finishTexture(canvas)
  }

  const bg = ctx.createLinearGradient(0, 0, w, h)
  bg.addColorStop(0, '#0b1020')
  bg.addColorStop(1, '#141a33')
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
