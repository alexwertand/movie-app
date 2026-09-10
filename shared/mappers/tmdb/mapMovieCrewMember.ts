import type { TmdbCrewMember } from '#shared/types/tmdb/movie/TmdbCrewMember'
import type { MovieCrewMember } from '#shared/types/app/movie/MovieCrewMember'

export function mapMovieCrewMember(
  crewMember: TmdbCrewMember,
): MovieCrewMember {
  return {
    adult: crewMember.adult,
    gender: crewMember.gender,
    id: crewMember.id,
    knownForDepartment: crewMember.known_for_department,
    name: crewMember.name,
    originalName: crewMember.original_name,
    popularity: crewMember.popularity,
    profilePath: crewMember.profile_path,
    creditId: crewMember.credit_id,
    department: crewMember.department,
    job: crewMember.job
  }
}