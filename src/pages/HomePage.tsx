import { Link } from "react-router";
import { MovieCard } from "../components/MovieCard";
import { useMovies } from "../hooks/useMovies";

export function HomePage() {
  const { movies, isLoading, error } = useMovies();

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold text-white">Popular right now</h1>

      {isLoading && (
        <p role="status" className="text-slate-400">
          Loading movies...
        </p>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg bg-rose-900/50 p-4 text-rose-200"
        >
          <p className="font-semibold">Couldn't load movies.</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {!isLoading && !error && movies.length === 0 && (
        <p className="text-slate-400">No movies found.</p>
      )}

      {movies.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {movies.map((movie) => (
            <Link
              key={movie.id}
              to={`/movie/${movie.id}`}
              className="block rounded-lg transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <MovieCard movie={movie} />
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
