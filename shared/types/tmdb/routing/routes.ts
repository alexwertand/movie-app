export const ROUTES = {
  movie: 'movie',
  tv: 'tv',
  person: 'person',
  collections: 'collections',
} as const

export type RouteSegment = typeof ROUTES[keyof typeof ROUTES]