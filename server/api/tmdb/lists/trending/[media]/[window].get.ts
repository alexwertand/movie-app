import { tmdbFetch } from '#shared/tmdb'
import type { MovieItem } from '#shared/types/tmdb/lists/movie/MovieItem'
import type { TvItem } from '#shared/types/tmdb/lists/tv/TvItem'
import type { MediaType, TimeWindow } from '#shared/types/tmdb/lists/trending/list-types'
import type { PaginatedListResponse } from '#shared/types/tmdb/lists/PaginatedListResponse'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()

  const media = getRouterParam(event, 'media') as MediaType
  const window = getRouterParam(event, 'window') as TimeWindow

  // 1. validate media
  const allowedMedia: MediaType[] = ['all', 'movie', 'tv']

  if (!allowedMedia.includes(media)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid trending media type',
    })
  }

  // 2. validate window
  const allowedWindow: TimeWindow[] = ['day', 'week']
  if (!allowedWindow.includes(window)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid trending window',
    })
  }

  return tmdbFetch<PaginatedListResponse<MovieItem | TvItem>>(
    `/trending/${media}/${window}`,
    config.tmdbApiReadAccessToken
  )
})