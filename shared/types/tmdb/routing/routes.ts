export const ROUTES = {
  movie: 'movie',
  tv: 'tv',
  people: 'people',
  collections: 'collections',
} as const

export type RouteSegment = typeof ROUTES[keyof typeof ROUTES]