import type { MovieItem } from '#shared/types/tmdb/lists/movie/MovieItem'
import type { TvItem } from '#shared/types/tmdb/lists/tv/TvItem'
import type { PaginatedListResponse } from '#shared/types/tmdb/lists/PaginatedListResponse'
import type { MediaType, TimeWindow } from '#shared/types/tmdb/lists/trending/list-types'

export function useTrendingList(media: MediaType, window: TimeWindow) {
  return useFetch<PaginatedListResponse<MovieItem | TvItem>>(
    `/api/tmdb/lists/trending/${media}/${window}`
  )
}