import type { TmdbCastMember } from '#shared/types/tmdb/movie/TmdbCastMember'
import type { MovieCastMember } from '#shared/types/app/movie/MovieCastMember'

export function mapMovieCastMember(
  castMember: TmdbCastMember,
): MovieCastMember {
  return {
    adult: castMember.adult,
    gender: castMember.gender,
    id: castMember.id,
    knownForDepartment: castMember.known_for_department,
    name: castMember.name,
    originalName: castMember.original_name,
    popularity: castMember.popularity,
    profilePath: castMember.profile_path,
    castId: castMember.cast_id,
    character: castMember.character,
    creditId: castMember.credit_id,
    order: castMember.order
  }
}