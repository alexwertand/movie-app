import type { CSSProperties } from 'vue'
import type { HeroPalette } from '#shared/types/app/hero/HeroPalette'
import type { HeroSwatch } from '#shared/types/app/hero/HeroSwatch'
import type { Rgb } from '#shared/types/app/Rgb'

import { getHeroTextColor } from '#shared/utils/getHeroTextColor'
import { createGradient } from '#shared/utils/createGradient'

export async function useHeroTheme(
  imageUrl: string,
  swatch: HeroSwatch = 'vibrant',
) {
  const palette = useState<HeroPalette>('hero-palette', () => ({}))

  if (import.meta.server) {
    const { Vibrant } = await import('node-vibrant/node')

    const p = await Vibrant
      .from(imageUrl)
      .getPalette()

    palette.value = {
      vibrant: p.Vibrant?.rgb as Rgb | undefined,
      darkVibrant: p.DarkVibrant?.rgb as Rgb | undefined,
      muted: p.Muted?.rgb as Rgb | undefined,
      darkMuted: p.DarkMuted?.rgb as Rgb | undefined,
    }
  }

  const rgb: Rgb = palette.value[swatch] ?? [32, 32, 32]

  const backgroundStyle: CSSProperties = {
    backgroundImage: createGradient(rgb)
  }

  const textColor = getHeroTextColor(rgb)

  return {
    palette: readonly(palette),
    rgb,
    backgroundStyle,
    textColor,
  }
}