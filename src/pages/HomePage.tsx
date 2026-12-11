import { MovieGrid } from "../components/MovieGrid";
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

      {movies.length > 0 && <MovieGrid movies={movies} />}
    </>
  );
}
