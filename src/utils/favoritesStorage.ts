import type { Movie } from "../types/movie";

export const FAVORITES_KEY = "movie-discovery:favorites";

function isMovie(value: unknown): value is Movie {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "title" in value &&
    typeof value.title === "string" &&
    "overview" in value &&
    typeof value.overview === "string" &&
    "poster_path" in value &&
    (typeof value.poster_path === "string" || value.poster_path === null) &&
    "release_date" in value &&
    typeof value.release_date === "string" &&
    "vote_average" in value &&
    typeof value.vote_average === "number"
  );
}

export function loadFavorites(): Movie[] {
  try {
    const saved = localStorage.getItem(FAVORITES_KEY);

    if (saved === null) {
      return [];
    }

    const parsed: unknown = JSON.parse(saved);

    if (Array.isArray(parsed) && parsed.every(isMovie)) {
      return parsed;
    }

    return [];
  } catch {
    return [];
  }
}

export function saveFavorites(favorites: Movie[]): void {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch {
    // Storage can be full or blocked. The app keeps working; it just can't save.
  }
}
