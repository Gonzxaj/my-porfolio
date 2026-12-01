import { FLOOR_Y } from './room.js'

// The room's furniture is ~2.2x real scale (desk height 1.66)
export const SCALE = 2.2
export const SPEED = 1.5 * SCALE // m/s of the animation step × scale, so the feet do not slide
export const TURN = 10 // how fast it turns toward where it walks
export const FADE = 0.25 // seconds of idle <-> walk transition
export const RADIUS = 0.45
export const START = [0, FLOOR_Y, 1.5]
export const START_ROTATION = [0, -Math.PI / 4, 0]

export const MOVE_KEYS = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
}
