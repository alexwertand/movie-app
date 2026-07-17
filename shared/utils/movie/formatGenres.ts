import type { Genre } from '#shared/types/tmdb/genre/Genre'

export function formatGenres(
  genres: Genre[],
  locale: string,
): string {
  const formatter = new Intl.ListFormat(locale, {
    style: 'long',
    type: 'conjunction',
  })

  return formatter.format(
    genres.map(genre => genre.name),
  )
}