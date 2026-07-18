import type { HeroPalette } from '#shared/types/app/hero/HeroPalette'
import type { Rgb } from '#shared/types/app/Rgb'

const FALLBACK: Rgb = [32, 36, 48]

export function pickHeroColor(
  palette: HeroPalette
): Rgb {
  const candidates = Object.values(palette)
    .filter(Boolean)


  if (!candidates.length) {
    return FALLBACK
  }


  let bestColor = FALLBACK
  let bestScore = Number.NEGATIVE_INFINITY


  for (const swatch of candidates) {
    const score = scoreColor(
      swatch.rgb,
      swatch.population
    )


    if (score > bestScore) {
      bestScore = score
      bestColor = swatch.rgb
    }
  }


  return bestColor
}


function scoreColor(
  [r, g, b]: Rgb,
  population: number
) {
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)

  const chroma = max - min

  const brightness =
    (r + g + b) / 3


  let score = 0


  /**
   * Основний критерій:
   * колір повинен займати площу
   */
  score += population * 10


  /**
   * Хороша насиченість:
   *
   * 30-120  -> добре
   * >150    -> часто акцентний колір
   */
  if (chroma >= 30 && chroma <= 120) {
    score += 1000
  }

  if (chroma > 120) {
    score -= 2000
  }

  if (chroma < 20) {
    score -= 1500
  }


  /**
   * Hero background краще темний
   */
  if (brightness >= 35 && brightness <= 120) {
    score += 1000
  }


  /**
   * Занадто темний майже чорний
   */
  if (brightness < 25) {
    score -= 5000
  }


  /**
   * Занадто світлий
   */
  if (brightness > 210) {
    score -= 5000
  }


  return score
}