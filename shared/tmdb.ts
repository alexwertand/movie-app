export const tmdbFetch = async <T>(
  url: string,
  token: string
): Promise<T> => {
  return await $fetch<T>(`https://api.themoviedb.org/3${url}`, {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })
}