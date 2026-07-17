import type { MovieItem } from '#shared/types/tmdb/lists/movie/MovieItem'
import type { TvItem } from '#shared/types/tmdb/lists/tv/TvItem'

export const mapMedia = (item: MovieItem | TvItem) => {
  const isMovie = 'title' in item
  const mediaType: 'movie' | 'tv' = isMovie ? 'movie' : 'tv'

  return {
    id: item.id,
    title: isMovie ? item.title : item.name,
    releaseDate: isMovie ? item.release_date : item.first_air_date,
    posterPath: item.poster_path,
    backdropPath: item.backdrop_path,
    mediaType: mediaType,
    voteAverage: item.vote_average,
  }
}