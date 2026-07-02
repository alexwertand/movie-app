export const ICONS = {
  search: 'tabler:search',
  movie: 'tabler:movie',
  tv: 'tabler:device-tv',
  user: 'tabler:user',
  heart: 'tabler:heart',
  bookmark: 'tabler:bookmark',
} as const

export type IconName = keyof typeof ICONS