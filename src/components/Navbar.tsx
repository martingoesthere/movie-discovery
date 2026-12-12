import { Link } from "react-router";
import { useFavorites } from "../hooks/useFavorites";

export function Navbar() {
  const { favorites } = useFavorites();

  return (
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-8 py-4">
      <Link
        to="/"
        className="text-2xl font-bold text-white hover:text-indigo-300"
      >
        🎬 Movie Discovery
      </Link>
      <nav aria-label="Main" className="flex gap-6">
        <Link
          to="/search"
          className="font-medium text-slate-300 hover:text-white"
        >
          Search
        </Link>
        <Link
          to="/favorites"
          className="font-medium text-slate-300 hover:text-white"
        >
          Favorites ({favorites.length})
        </Link>
      </nav>
    </header>
  );
}
