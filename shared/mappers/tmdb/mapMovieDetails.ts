import type { MovieDetails } from '#shared/types/tmdb/movie/MovieDetails'

export const mapMovieDetails = (movie: MovieDetails) => {
  return {
    adult: movie.adult,
    backdropPath: movie.backdrop_path,
    budget: movie.budget,
    homepage: movie.homepage,
    id: movie.id,
    imdbId: movie.imdb_id,
    originCountry: movie.origin_country,
    originalLanguage: movie.original_language,
    originalTitle: movie.original_title,
    overview: movie.overview,
    popularity: movie.popularity,
    posterPath: movie.poster_path,
    releaseDate: movie.release_date,
    revenue: movie.revenue,
    runtime: movie.runtime,
    status: movie.status,
    tagline: movie.tagline,
    title: movie.title,
    video: movie.video,
    voteAverage: movie.vote_average,
    voteCount: movie.vote_count,
    belongsToCollection: movie.belongs_to_collection,
    genres: movie.genres
  }
}