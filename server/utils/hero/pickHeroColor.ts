import type { HeroColor } from '#shared/types/app/hero/HeroColor'
import type { HeroPalette } from '#shared/types/app/hero/HeroPalette'
import type { HeroPaletteColor } from '#shared/types/app/hero/HeroPaletteColor'

const FALLBACK: HeroColor = {
  rgb: [32, 36, 48],
}

export function pickHeroColor(
  palette: HeroPalette,
): HeroColor {
  const candidates: HeroPaletteColor[] = [
    palette.vibrant,
    palette.darkVibrant,
    palette.muted,
    palette.darkMuted,
  ].filter(
    (color): color is HeroPaletteColor => color !== undefined,
  )

  if (candidates.length === 0) {
    return FALLBACK
  }

  let best = candidates[0]!
  let bestScore = Number.NEGATIVE_INFINITY

  for (const color of candidates) {
    const score = scoreColor(color)

    if (score > bestScore) {
      bestScore = score
      best = color
    }
  }

  return {
    rgb: best.rgb,
  }
}

function scoreColor(
  color: HeroPaletteColor,
): number {
  const [r, g, b] = color.rgb

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)

  const brightness = (r + g + b) / 3
  const saturation = max - min

  let score = 0

  // Домінуючі кольори важливіші
  score += color.population * 0.01

  // Але насичені також мають перевагу
  score += saturation * 1.2

  // Не беремо майже чорний
  if (brightness < 25) {
    score -= 150
  }

  // Не беремо майже білий
  if (brightness > 230) {
    score -= 120
  }

  // Не беремо майже сірий
  if (saturation < 20) {
    score -= 80
  }

  return score
}