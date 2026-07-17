import type { MovieVideo } from '#shared/types/app/movie/MovieVideo'

const VIDEO_PRIORITY = [
  { type: 'Trailer', official: true },
  { type: 'Trailer' },
  { type: 'Teaser' },
  { type: 'Clip' },
  { type: 'Featurette' },
  { type: 'Behind the Scenes' },
] as const

export function getPrimaryMovieVideo(
  videos: MovieVideo[],
): MovieVideo | null {
  for (const priority of VIDEO_PRIORITY) {
    const video = videos.find(video => {
      if (video.site !== 'YouTube') {
        return false
      }

      if (video.type !== priority.type) {
        return false
      }

      if (
        'official' in priority &&
        video.official !== priority.official
      ) {
        return false
      }

      return true
    })

    if (video) {
      return video
    }
  }

  return videos.find(video => video.site === 'YouTube') ?? null
}