import { tmdbFetch } from '#shared/tmdb'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const id = getRouterParam(event, 'id')

  return await tmdbFetch(
    `/tv/${id}`,
    config.tmdbApiReadAccessToken
  )
})