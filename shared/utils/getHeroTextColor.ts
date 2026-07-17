import type { Rgb } from '#shared/types/app/Rgb'

export function getHeroTextColor([r, g, b]: Rgb) {
  const luminance =
    0.2126 * r +
    0.7152 * g +
    0.0722 * b

  return luminance > 150
    ? 'text-black'
    : 'text-white'
}