// Room center (Blender Z-up → three.js Y-up)
export const TARGET = [0, 2.3, 0]
// Same isometric angle as the Blender camera (54.74° / 45°)
export const CAM_POS = [-17.32, 19.9 + TARGET[1] - 2.58, 17.32]
// What must fit on screen (width x height in world units)
export const FRAME = { w: 24.7, h: 13.9 }

export const ORBIT = {
  minAzimuthAngle: -Math.PI / 4 - 0.45,
  maxAzimuthAngle: -Math.PI / 4 + 0.45,
  minPolarAngle: 0.6,
  maxPolarAngle: 1.15,
  minZoom: 20,
  maxZoom: 250,
}

export const BACKGROUND = '#1b1d26'

// Zoom to a screen (see components/scene/CameraRig.jsx)
export const FOCUS = {
  duration: 1.4, // seconds of the enter / exit animation
  distance: 6, // how far from the screen the camera stands (orthographic: size does not change)
  clearance: 0.4, // on arrival, everything farther than this in front of the screen is clipped (chair, character)
  overscan: 1.04, // > 1 = the screen fills the viewport with a bit to spare
}
