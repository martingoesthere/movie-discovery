import { useContext } from "react";
import {
  FavoritesContext,
  type FavoritesContextValue,
} from "../context/favoritesContext";

export function useFavorites(): FavoritesContextValue {
  const value = useContext(FavoritesContext);

  if (value === null) {
    throw new Error("useFavorites must be used inside a FavoritesProvider");
  }

  return value;
}
