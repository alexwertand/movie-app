import { tmdbFetch } from '#shared/tmdb'
import type {
  MediaType,
  MediaListMap,
} from '#shared/types/tmdb/lists/list-types'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()

  const media = getRouterParam(event, 'media') as MediaType
  const type = getRouterParam(event, 'type') as string

  const map: Record<MediaType, Record<string, string>> = {
    movie: {
      popular: '/movie/popular',
      top_rated: '/movie/top_rated',
      upcoming: '/movie/upcoming',
      now_playing: '/movie/now_playing',
    },
    tv: {
      popular: '/tv/popular',
      top_rated: '/tv/top_rated',
      airing_today: '/tv/airing_today',
      on_the_air: '/tv/on_the_air'
    },
  }

  // 1. basic validation
  if (!media || !map[media]) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid media type',
    })
  }

  const endpoint = map[media][type]

  // 2. strict validation
  if (!endpoint) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid list type for selected media',
    })
  }

  return tmdbFetch(
    endpoint,
    config.tmdbApiReadAccessToken
  )
})