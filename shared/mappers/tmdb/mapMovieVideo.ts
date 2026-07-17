import type { MovieVideo as TmdbMovieVideo } from '#shared/types/tmdb/movie/MovieVideo'
import type { MovieVideo } from '#shared/types/app/movie/MovieVideo'

export function mapMovieVideo(item: TmdbMovieVideo): MovieVideo {
  return {
    id: item.id,
    name: item.name,
    key: item.key,
    site: item.site,
    size: item.size,
    type: item.type,
    official: item.official,
    publishedAt: item.published_at,
  }
}