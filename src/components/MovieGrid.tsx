import { Link } from "react-router";
import type { Movie } from "../types/movie";
import { FavoriteButton } from "./FavoriteButton";
import { MovieCard } from "./MovieCard";

interface MovieGridProps {
  movies: Movie[];
}

export function MovieGrid({ movies }: MovieGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {movies.map((movie) => (
        <div key={movie.id} className="relative">
          <Link
            to={`/movie/${movie.id}`}
            className="block rounded-lg transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <MovieCard movie={movie} />
          </Link>
          <FavoriteButton movie={movie} className="absolute right-2 top-2" />
        </div>
      ))}
    </div>
  );
}
