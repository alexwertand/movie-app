import type { MovieDetails } from './MovieDetails'
import type { HeroPalette } from '#shared/types/app/hero/HeroPalette'
import type { Rgb } from '#shared/types/app/Rgb'

export interface MoviePageData {
  movie: MovieDetails

  heroTheme: {
    palette: HeroPalette
    rgb: Rgb
    backgroundStyle: {
      backgroundImage: string
    }
    textColor: string
  }
}