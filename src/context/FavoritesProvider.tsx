import { useEffect, useState, type ReactNode } from "react";
import type { Movie } from "../types/movie";
import { loadFavorites, saveFavorites } from "../utils/favoritesStorage";
import { FavoritesContext } from "./favoritesContext";

interface FavoritesProviderProps {
  children: ReactNode;
}

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const [favorites, setFavorites] = useState<Movie[]>(loadFavorites);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  function isFavorite(movieId: number): boolean {
    return favorites.some((movie) => movie.id === movieId);
  }

  function toggleFavorite(movie: Movie): void {
    setFavorites((previous) =>
      previous.some((saved) => saved.id === movie.id)
        ? previous.filter((saved) => saved.id !== movie.id)
        : [movie, ...previous],
    );
  }

  return (
    <FavoritesContext value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext>
  );
}
