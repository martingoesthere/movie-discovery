import type { Movie, MovieDetails } from "../types/movie";

const API_BASE_URL = "https://api.themoviedb.org/3";

export class MovieNotFoundError extends Error {
  constructor(id: string) {
    super(`Movie ${id} was not found`);
    this.name = "MovieNotFoundError";
  }
}

interface MovieListResponse {
  results: Movie[];
}

function isMovieListResponse(value: unknown): value is MovieListResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "results" in value &&
    Array.isArray(value.results)
  );
}

function isMovieDetails(value: unknown): value is MovieDetails {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "title" in value &&
    typeof value.title === "string" &&
    "genres" in value &&
    Array.isArray(value.genres)
  );
}

function tmdbGet(path: string): Promise<Response> {
  const token = import.meta.env.VITE_TMDB_TOKEN;

  if (!token) {
    throw new Error(
      "Missing VITE_TMDB_TOKEN. Add it to .env.local and restart the dev server.",
    );
  }

  return fetch(`${API_BASE_URL}${path}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      accept: "application/json",
    },
  });
}

async function fetchMovieList(path: string): Promise<Movie[]> {
  const response = await tmdbGet(path);

  if (!response.ok) {
    throw new Error(`TMDB request failed with status ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!isMovieListResponse(data)) {
    throw new Error("TMDB sent data in an unexpected shape");
  }

  return data.results;
}

export function fetchPopularMovies(): Promise<Movie[]> {
  return fetchMovieList("/movie/popular?language=en-US&page=1");
}

export function searchMovies(query: string): Promise<Movie[]> {
  return fetchMovieList(
    `/search/movie?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`,
  );
}

export async function fetchMovieDetails(id: string): Promise<MovieDetails> {
  const response = await tmdbGet(
    `/movie/${encodeURIComponent(id)}?language=en-US`,
  );

  if (response.status === 404) {
    throw new MovieNotFoundError(id);
  }

  if (!response.ok) {
    throw new Error(`TMDB request failed with status ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!isMovieDetails(data)) {
    throw new Error("TMDB sent data in an unexpected shape");
  }

  return data;
}
