import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import type { Movie, MovieDetails } from "../types/movie";

export const TMDB_URL = "https://api.themoviedb.org/3";

export const testMovies: Movie[] = [
  {
    id: 550,
    title: "Fight Club",
    overview: "An insomniac office worker forms an underground club.",
    poster_path: "/poster123.jpg",
    release_date: "1999-10-15",
    vote_average: 8.4,
  },
  {
    id: 603,
    title: "The Matrix",
    overview: "A hacker learns the truth about reality.",
    poster_path: null,
    release_date: "1999-03-31",
    vote_average: 8.2,
  },
];

export const testMovieDetails: MovieDetails = {
  ...testMovies[0],
  runtime: 139,
  genres: [
    { id: 18, name: "Drama" },
    { id: 53, name: "Thriller" },
  ],
};

export const testSearchResults: Movie[] = [
  testMovies[1],
  {
    id: 604,
    title: "The Matrix Reloaded",
    overview: "Neo and the rebels fight the machines.",
    poster_path: null,
    release_date: "2003-05-15",
    vote_average: 7.0,
  },
];

function hasValidToken(request: Request): boolean {
  return request.headers.get("Authorization") === "Bearer test-token";
}

function invalidTokenResponse() {
  return HttpResponse.json(
    { status_message: "Invalid API key" },
    { status: 401 },
  );
}

export const handlers = [
  http.get(`${TMDB_URL}/movie/popular`, ({ request }) => {
    if (!hasValidToken(request)) {
      return invalidTokenResponse();
    }

    return HttpResponse.json({ results: testMovies });
  }),

  http.get(`${TMDB_URL}/movie/:id`, ({ request, params }) => {
    if (!hasValidToken(request)) {
      return invalidTokenResponse();
    }

    if (params.id === String(testMovieDetails.id)) {
      return HttpResponse.json(testMovieDetails);
    }

    return HttpResponse.json(
      { status_message: "The resource you requested could not be found." },
      { status: 404 },
    );
  }),

  http.get(`${TMDB_URL}/search/movie`, ({ request }) => {
    if (!hasValidToken(request)) {
      return invalidTokenResponse();
    }

    const query = new URL(request.url).searchParams.get("query") ?? "";

    if (query.toLowerCase().includes("matrix")) {
      return HttpResponse.json({ results: testSearchResults });
    }

    return HttpResponse.json({ results: [] });
  }),
];

export const server = setupServer(...handlers);
