import { createContext } from "react";
import type { Movie } from "../types/movie";

export interface FavoritesContextValue {
  favorites: Movie[];
  isFavorite: (movieId: number) => boolean;
  toggleFavorite: (movie: Movie) => void;
}

export const FavoritesContext = createContext<FavoritesContextValue | null>(
  null,
);
