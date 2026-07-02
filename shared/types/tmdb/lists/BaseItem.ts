export interface BaseItem {
  id: number
  adult: boolean
  original_language: string
  overview: string
  genre_ids: number[]
  poster_path: string | null
  backdrop_path: string | null
  vote_average: number
  popularity: number
  vote_count: number
}