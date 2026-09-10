import { oklch, rgb } from 'culori'

import type { HeroColor } from '#shared/types/app/hero/HeroColor'

export function adjustHeroColor(
  color: HeroColor,
): HeroColor {
  const sourceRgb = rgb({
    mode: 'rgb',
    r: color.rgb[0] / 255,
    g: color.rgb[1] / 255,
    b: color.rgb[2] / 255,
  })

  if (!sourceRgb) {
    return color
  }

  const sourceOklch = oklch(sourceRgb)

  if (!sourceOklch) {
    return color
  }

  let {
    l,
    c,
    h,
  } = sourceOklch

  // не даємо кольору провалитися в чорний
  if (l < 0.16) {
    l = 0.16
  }

  // не даємо кольору стати занадто світлим
  if (l > 0.58) {
    l = 0.58
  }

  // прибираємо кислотні кольори
  if (c > 0.16) {
    c = 0.16
  }

  const adjustedRgb = rgb({
    mode: 'oklch',
    l,
    c,
    h,
  })

  if (!adjustedRgb) {
    return color
  }

  return {
    ...color,

    rgb: [
      Math.round(adjustedRgb.r * 255),
      Math.round(adjustedRgb.g * 255),
      Math.round(adjustedRgb.b * 255),
    ],
  }
}