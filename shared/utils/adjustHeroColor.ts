import type { Rgb } from '#shared/types/app/Rgb'

export function adjustHeroColor([r, g, b]: Rgb): Rgb {
  const brightness = (r + g + b) / 3

  let factor = 1

  // світлі кольори затемняємо сильніше
  if (brightness > 170) {
    factor = 0.45
  }
  else if (brightness > 140) {
    factor = 0.55
  }
  else if (brightness > 110) {
    factor = 0.65
  }
  else if (brightness > 80) {
    factor = 0.78
  }
  else {
    factor = 0.9
  }

  return [
    clamp(r * factor),
    clamp(g * factor),
    clamp(b * factor),
  ]
}

function clamp(value: number) {
  return Math.max(0, Math.min(255, Math.round(value)))
}