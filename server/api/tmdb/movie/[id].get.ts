import { tmdbFetch } from '#shared/tmdb'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const id = getRouterParam(event, 'id')

  return await tmdbFetch(
    `/movie/${id}`,
    config.tmdbApiReadAccessToken
  )
})