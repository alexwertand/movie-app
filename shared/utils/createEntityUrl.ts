import type { RouteSegment } from '#shared/types/tmdb/routing/routes'
import { createSlug } from './createSlug'

interface EntityUrlOptions {
  segment: RouteSegment
  id: number
  slug?: string
}

export function createEntityUrl({
  segment,
  id,
  slug,
}: EntityUrlOptions): string {
  const base = `/${segment}/${id}`

  if (!slug) return base

  return `${base}-${createSlug(slug)}`
}