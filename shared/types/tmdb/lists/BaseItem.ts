import type { RouteSegment} from '#shared/types/tmdb/routing/routes'

export interface BaseItem {
  media_type: Extract<RouteSegment, 'movie' | 'tv'>
  id: number
  adult: boolean
  original_language: string
  overview: string
  genre_ids: number[]
  poster_path: string | null
  backdrop_path: string | null
  vote_average: number
  popularity: number
  vote_count: number
}