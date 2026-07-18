import type { CollectionSummary } from '#shared/types/tmdb/collection/CollectionSummary'
import type { Genre } from '#shared/types/tmdb/genre/Genre'

export interface TmdbMovieDetails {
  adult: boolean
  backdrop_path: string | null
  budget: number
  homepage: string
  id: number
  imdb_id: string
  origin_country: string[]
  original_language: string
  original_title: string
  overview: string
  popularity: number
  poster_path: string | null
  release_date: string
  revenue: number
  runtime: number
  status: string
  tagline: string
  title: string
  video: boolean
  vote_average: number
  vote_count: number
  belongs_to_collection: CollectionSummary | null
  genres: Genre[]
}