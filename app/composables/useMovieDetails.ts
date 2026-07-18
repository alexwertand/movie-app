import type { MoviePageData } from '#shared/types/app/movie/MoviePageData'

export function useMovieDetails(id: number) {
  return useFetch<MoviePageData>(
    `/api/tmdb/movie/${id}`
  )
}