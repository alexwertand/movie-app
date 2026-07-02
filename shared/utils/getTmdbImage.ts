import type { TmdbImageSize } from '#shared/types/tmdb/image-size'

export const getTmdbImage = (
  path: string | null,
  size: TmdbImageSize = 'w500'
) => {
  if (!path) {
    return '/images/placeholder-poster.webp'
  }
  
  return `https://image.tmdb.org/t/p/${size}${path}`
}