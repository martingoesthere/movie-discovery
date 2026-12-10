import { useEffect, useState } from "react";
import { fetchMovieDetails, MovieNotFoundError } from "../api/tmdb";
import type { MovieDetails } from "../types/movie";

interface UseMovieDetailsResult {
  movie: MovieDetails | null;
  isLoading: boolean;
  error: string | null;
  notFound: boolean;
}

interface LoadedResult {
  id: string;
  movie: MovieDetails | null;
  error: string | null;
  notFound: boolean;
}

export function useMovieDetails(id: string): UseMovieDetailsResult {
  const [result, setResult] = useState<LoadedResult | null>(null);

  useEffect(() => {
    let ignore = false;

    fetchMovieDetails(id)
      .then((movie) => {
        if (!ignore) {
          setResult({ id, movie, error: null, notFound: false });
        }
      })
      .catch((err: unknown) => {
        if (ignore) {
          return;
        }

        if (err instanceof MovieNotFoundError) {
          setResult({ id, movie: null, error: null, notFound: true });
        } else {
          setResult({
            id,
            movie: null,
            error: err instanceof Error ? err.message : "Unknown error",
            notFound: false,
          });
        }
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  if (result === null || result.id !== id) {
    return { movie: null, isLoading: true, error: null, notFound: false };
  }

  return {
    movie: result.movie,
    isLoading: false,
    error: result.error,
    notFound: result.notFound,
  };
}
