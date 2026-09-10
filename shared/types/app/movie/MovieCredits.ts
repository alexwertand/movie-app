import type { MovieCastMember } from './MovieCastMember'
import type { MovieCrewMember } from './MovieCrewMember'

export interface MovieCredits {
  cast: MovieCastMember[]
  crew: MovieCrewMember[]
}