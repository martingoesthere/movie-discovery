import { useEffect, useState } from "react";
import { searchMovies } from "../api/tmdb";
import type { Movie } from "../types/movie";

interface UseMovieSearchResult {
  movies: Movie[];
  isLoading: boolean;
  error: string | null;
}

interface LoadedSearch {
  query: string;
  movies: Movie[];
  error: string | null;
}

export function useMovieSearch(query: string): UseMovieSearchResult {
  const [result, setResult] = useState<LoadedSearch | null>(null);

  useEffect(() => {
    if (query === "") {
      return;
    }

    let ignore = false;

    searchMovies(query)
      .then((movies) => {
        if (!ignore) {
          setResult({ query, movies, error: null });
        }
      })
      .catch((err: unknown) => {
        if (!ignore) {
          setResult({
            query,
            movies: [],
            error: err instanceof Error ? err.message : "Unknown error",
          });
        }
      });

    return () => {
      ignore = true;
    };
  }, [query]);

  if (query === "") {
    return { movies: [], isLoading: false, error: null };
  }

  if (result === null || result.query !== query) {
    return { movies: [], isLoading: true, error: null };
  }

  return { movies: result.movies, isLoading: false, error: result.error };
}
