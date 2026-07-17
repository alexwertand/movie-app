export const tmdbFetch = async <T>(
  url: string
): Promise<T> => {
  const config = useRuntimeConfig()

  return await $fetch<T>(`https://api.themoviedb.org/3${url}`, {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${config.tmdbApiReadAccessToken}`,
    },
  })
}