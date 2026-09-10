import { mapMovieCastMember } from './mapMovieCastMember'
import { mapMovieCrewMember } from './mapMovieCrewMember'

import type { MovieCreditsResponse } from '#shared/types/tmdb/movie/MovieCreditsResponse'

export const mapMovieCreditsResponse = (
  response: MovieCreditsResponse
) => {
  return {
    cast: response.cast.map(mapMovieCastMember),
    crew: response.crew.map(mapMovieCrewMember)
  }
}