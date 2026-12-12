import { Link } from "react-router";
import { MovieGrid } from "../components/MovieGrid";
import { useFavorites } from "../hooks/useFavorites";

export function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold text-white">My favorites</h1>

      {favorites.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-700 p-8 text-center">
          <p className="mb-4 text-slate-400">No favorites yet.</p>
          <Link to="/" className="text-indigo-300 hover:text-indigo-200">
            Browse popular movies
          </Link>
        </div>
      ) : (
        <MovieGrid movies={favorites} />
      )}
    </>
  );
}
