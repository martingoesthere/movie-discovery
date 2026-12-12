import { startTransition } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { useFavorites } from "../hooks/useFavorites";

export function Navbar() {
  const { favorites } = useFavorites();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    startTransition(() => {
      logout();
      navigate("/");
    });
  }

  return (
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-8 py-4">
      <Link
        to="/"
        className="text-2xl font-bold text-white hover:text-indigo-300"
      >
        🎬 Movie Discovery
      </Link>
      <nav aria-label="Main" className="flex items-center gap-6">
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
        {user ? (
          <>
            <span className="text-slate-400">Hi, {user.name}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-md border border-slate-600 px-3 py-1 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              Log out
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="font-medium text-slate-300 hover:text-white"
          >
            Log in
          </Link>
        )}
      </nav>
    </header>
  );
}
