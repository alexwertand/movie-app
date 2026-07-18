import type { TmdbMovieDetails } from '#shared/types/tmdb/movie/TmdbMovieDetails'
import { tmdbFetch } from '#shared/tmdb'
import { mapMovieDetails } from '#shared/mappers/tmdb/mapMovieDetails'
import { getTmdbImage } from '#shared/utils/getTmdbImage'
import { createHeroTheme } from '#server/utils/hero/createHeroTheme'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  const movie = await tmdbFetch<TmdbMovieDetails>(`/movie/${id}`)

  const movieDetails = mapMovieDetails(movie)

  const heroTheme = await createHeroTheme(
    getTmdbImage(movieDetails.posterPath, 'original'),
  )

  return {
    movie: movieDetails,
    heroTheme,
  }
})