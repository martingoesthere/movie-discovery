import { useFavorites } from "../hooks/useFavorites";
import type { Movie } from "../types/movie";

interface FavoriteButtonProps {
  movie: Movie;
  className?: string;
}

export function FavoriteButton({ movie, className = "" }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isSaved = isFavorite(movie.id);
  const label = isSaved
    ? `Remove ${movie.title} from favorites`
    : `Add ${movie.title} to favorites`;

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(movie)}
      aria-label={label}
      title={label}
      className={`rounded-full bg-slate-900/80 p-2 text-lg leading-none shadow transition hover:scale-110 ${className}`}
    >
      {isSaved ? "❤️" : "🤍"}
    </button>
  );
}
