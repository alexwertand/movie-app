import type { MovieItem } from "#shared/types/tmdb/lists/movie/MovieItem"
import type { TvItem } from "#shared/types/tmdb/lists/tv/TvItem"

export type MediaType = 'movie' | 'tv'

export type MovieListType =
  | 'popular'
  | 'top_rated'
  | 'upcoming'
  | 'now_playing'

export type TvListType =
  | 'popular'
  | 'top_rated'
  | 'airing_today'
  | 'on_the_air'

export type MediaListMap = {
  movie: MovieListType
  tv: TvListType
}

export type MediaItemMap = {
  movie: MovieItem
  tv: TvItem
}

export type ValidListRoute =
  | { media: 'movie'; type: MovieListType }
  | { media: 'tv'; type: TvListType }