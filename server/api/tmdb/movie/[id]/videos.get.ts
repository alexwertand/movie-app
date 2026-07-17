import { tmdbFetch } from '#shared/tmdb'
import type { MovieVideosResponse } from '#shared/types/tmdb/movie/MovieVideosResponse'
import { mapMovieVideosResponse } from '#shared/mappers/tmdb/mapMovieVideosResponse'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const response = await tmdbFetch<MovieVideosResponse>(`/movie/${id}/videos`)

  return mapMovieVideosResponse(response)
})