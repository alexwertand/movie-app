import { wcagContrast } from 'culori'

import type { Rgb } from '#shared/types/app/Rgb'

const WHITE = {
  mode: 'rgb' as const,
  r: 1,
  g: 1,
  b: 1,
}

const BLACK = {
  mode: 'rgb' as const,
  r: 0,
  g: 0,
  b: 0,
}

export function getHeroTextColor(
  [r, g, b]: Rgb,
) {
  const background = {
    mode: 'rgb' as const,
    r: r / 255,
    g: g / 255,
    b: b / 255,
  }

  const whiteContrast = wcagContrast(
    background,
    WHITE,
  )

  const blackContrast = wcagContrast(
    background,
    BLACK,
  )

  return whiteContrast >= blackContrast
    ? 'text-white'
    : 'text-black'
}