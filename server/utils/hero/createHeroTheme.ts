import type { HeroColor } from '#shared/types/app/hero/HeroColor'
import type { HeroPalette } from '#shared/types/app/hero/HeroPalette'

import { adjustHeroColor } from '#shared/utils/adjustHeroColor'
import { createGradient } from '#shared/utils/createGradient'
import { getHeroTextColor } from '#shared/utils/getHeroTextColor'

import { pickHeroColor } from './pickHeroColor'

export async function createHeroTheme(imageUrl: string) {
  const { Vibrant } = await import('node-vibrant/node')

  const p = await Vibrant
    .from(imageUrl)
    .getPalette()

  const palette: HeroPalette = {
    vibrant: p.Vibrant
      ? {
          rgb: p.Vibrant.rgb as [number, number, number],
          population: p.Vibrant.population,
        }
      : undefined,

    darkVibrant: p.DarkVibrant
      ? {
          rgb: p.DarkVibrant.rgb as [number, number, number],
          population: p.DarkVibrant.population,
        }
      : undefined,

    muted: p.Muted
      ? {
          rgb: p.Muted.rgb as [number, number, number],
          population: p.Muted.population,
        }
      : undefined,

    darkMuted: p.DarkMuted
      ? {
          rgb: p.DarkMuted.rgb as [number, number, number],
          population: p.DarkMuted.population,
        }
      : undefined,
  }

  const pickedColor = pickHeroColor(palette)

  const heroColor: HeroColor = adjustHeroColor(pickedColor)

  return {
    palette,

    rgb: heroColor.rgb,

    backgroundStyle: {
      backgroundImage: createGradient(heroColor.rgb),
    },

    textColor: getHeroTextColor(heroColor.rgb),
  }
}