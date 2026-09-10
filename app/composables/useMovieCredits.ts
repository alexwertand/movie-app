import type { MovieCredits } from '#shared/types/app/movie/MovieCredits'

export function useMovieCredits(movieId: number) {
  return useFetch<MovieCredits>(
    `/api/tmdb/movie/${movieId}/credits`
  )
}