import type { BaseItem } from '#shared/types/tmdb/lists/BaseItem'

export interface MovieItem extends BaseItem {
  media_type: 'movie'
  title: string
  original_title: string
  release_date: string
  video: boolean
  name?: never
  original_name?: never
  first_air_date?: never
  origin_country?: never
}