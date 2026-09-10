import type { Rgb } from '#shared/types/app/Rgb'

export function createGradient(
  [r, g, b]: Rgb,
) {
  return `linear-gradient(
    to right,
    rgba(${r}, ${g}, ${b}, 1) 0%,
    rgba(${r}, ${g}, ${b}, .88) 35%,
    rgba(${r}, ${g}, ${b}, .55) 60%,
    rgba(${r}, ${g}, ${b}, 0) 100%
  )`
}