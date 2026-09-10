import type { TmdbCastMember } from '#shared/types/tmdb/movie/TmdbCastMember'
import type { TmdbCrewMember } from '#shared/types/tmdb/movie/TmdbCrewMember'

export interface MovieCreditsResponse {
  id: number
  cast: TmdbCastMember[]
  crew: TmdbCrewMember[]
}