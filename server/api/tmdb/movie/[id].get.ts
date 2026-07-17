import { tmdbFetch } from '#shared/tmdb'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  return await tmdbFetch(`/movie/${id}`)
})