import { mapMovieVideo } from './mapMovieVideo'

import type { MovieVideosResponse } from '#shared/types/tmdb/movie/MovieVideosResponse'

export const mapMovieVideosResponse = (
  response: MovieVideosResponse
) => {
  return response.results.map(mapMovieVideo)
}