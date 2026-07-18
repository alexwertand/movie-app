import type { Rgb } from '#shared/types/app/Rgb'

export interface HeroSwatch {
  rgb: Rgb
  population: number
}

export interface HeroPalette {
  vibrant?: HeroSwatch
  darkVibrant?: HeroSwatch
  muted?: HeroSwatch
  darkMuted?: HeroSwatch
}