import { tmdbFetch } from '#shared/tmdb'
import type { MovieCreditsResponse } from '#shared/types/tmdb/movie/MovieCreditsResponse'
import { mapMovieCreditsResponse } from '#shared/mappers/tmdb/mapMovieCreditsResponse'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const response = await tmdbFetch<MovieCreditsResponse>(`/movie/${id}/credits`)

  return mapMovieCreditsResponse(response)
})