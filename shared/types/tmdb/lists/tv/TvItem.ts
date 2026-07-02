import type { BaseItem } from '#shared/types/tmdb/lists/BaseItem'

export interface TvItem extends BaseItem {
  media_type: 'tv'
  name: string
  original_name: string
  first_air_date: string
  origin_country: string[]
  title?: never
  original_title?: never
  release_date?: never
  video?: never
}