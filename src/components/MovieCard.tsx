import type { Movie } from "../types/movie";

const POSTER_BASE_URL = "https://image.tmdb.org/t/p/w342";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const year = movie.release_date
    ? movie.release_date.slice(0, 4)
    : "Unknown year";
  const rating =
    movie.vote_average > 0 ? `★ ${movie.vote_average.toFixed(1)}` : "Not rated";

  return (
    <article className="overflow-hidden rounded-lg bg-slate-800 shadow-md">
      {movie.poster_path ? (
        <img
          src={`${POSTER_BASE_URL}${movie.poster_path}`}
          alt={`Poster of ${movie.title}`}
          className="aspect-[2/3] w-full object-cover"
        />
      ) : (
        <div className="flex aspect-[2/3] w-full items-center justify-center bg-slate-700 text-sm text-slate-400">
          No poster
        </div>
      )}
      <div className="p-3">
        <h3 className="truncate font-semibold text-white">{movie.title}</h3>
        <p className="mt-1 flex justify-between text-sm text-slate-400">
          <span>{year}</span>
          <span>{rating}</span>
        </p>
      </div>
    </article>
  );
}
