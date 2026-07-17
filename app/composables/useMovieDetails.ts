import type { MovieDetails } from '#shared/types/tmdb/movie/MovieDetails'

export function useMovieDetails(id: number) {
  return useFetch<MovieDetails>(
    `/api/tmdb/movie/${id}`
  )
}