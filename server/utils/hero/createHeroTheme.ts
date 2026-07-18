import type { HeroPalette } from '#shared/types/app/hero/HeroPalette'
import type { Rgb } from '#shared/types/app/Rgb'

import { createGradient } from '#shared/utils/createGradient'
import { getHeroTextColor } from '#shared/utils/getHeroTextColor'

import { pickHeroColor } from './pickHeroColor'
import { adjustHeroColor } from '#shared/utils/adjustHeroColor'

export async function createHeroTheme(imageUrl: string) {
  const { Vibrant } = await import('node-vibrant/node')

  const p = await Vibrant
    .from(imageUrl)
    .getPalette()

  const palette: HeroPalette = {
    vibrant: p.Vibrant
      ? {
          rgb: p.Vibrant.rgb as Rgb,
          population: p.Vibrant.population,
        }
      : undefined,

    darkVibrant: p.DarkVibrant
      ? {
          rgb: p.DarkVibrant.rgb as Rgb,
          population: p.DarkVibrant.population,
        }
      : undefined,

    muted: p.Muted
      ? {
          rgb: p.Muted.rgb as Rgb,
          population: p.Muted.population,
        }
      : undefined,

    darkMuted: p.DarkMuted
      ? {
          rgb: p.DarkMuted.rgb as Rgb,
          population: p.DarkMuted.population,
        }
      : undefined,
  }

  const rgb = pickHeroColor(palette)

  return {
    palette,
    rgb,

    backgroundStyle: {
      backgroundImage: createGradient(rgb),
    },

    textColor: getHeroTextColor(rgb),
  }
}