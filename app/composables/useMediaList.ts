import type { PaginatedListResponse } from '#shared/types/tmdb/lists/PaginatedListResponse'
import type { MediaType, MediaListMap, MediaItemMap } from '#shared/types/tmdb/lists/list-types'

export function useMediaList<M extends MediaType>(media: M, type: MediaListMap[M]) {
  return useFetch<PaginatedListResponse<MediaItemMap[M]>>(
    `/api/tmdb/lists/${media}/${type}`
  )
}