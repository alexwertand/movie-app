import type { CollectionSummary } from '#shared/types/tmdb/collection/CollectionSummary'
import type { Genre } from '#shared/types/tmdb/genre/Genre'

export interface MovieDetails {
  adult: boolean
  backdropPath: string | null
  budget: number
  homepage: string
  id: number
  imdbId: string
  originCountry: string[]
  originalLanguage: string
  originalTitle: string
  overview: string
  popularity: number
  posterPath: string | null
  releaseDate: string
  revenue: number
  runtime: number
  status: string
  tagline: string
  title: string
  video: boolean
  voteAverage: number
  voteCount: number
  belongsToCollection: CollectionSummary | null
  genres: Genre[]
}