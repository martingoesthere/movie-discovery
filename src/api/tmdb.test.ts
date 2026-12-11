import { describe, it, expect, vi } from "vitest";
import { http, HttpResponse } from "msw";
import {
  fetchMovieDetails,
  fetchPopularMovies,
  MovieNotFoundError,
  searchMovies,
} from "./tmdb";
import {
  server,
  testMovieDetails,
  testMovies,
  testSearchResults,
  TMDB_URL,
} from "../test/server";

describe("fetchPopularMovies", () => {
  it("returns the popular movies", async () => {
    const movies = await fetchPopularMovies();

    expect(movies).toEqual(testMovies);
  });

  it("sends the token (the fake server rejects a wrong one)", async () => {
    vi.stubEnv("VITE_TMDB_TOKEN", "wrong-token");

    await expect(fetchPopularMovies()).rejects.toThrow("status 401");
  });

  it("throws an error when TMDB has a server problem", async () => {
    server.use(
      http.get(`${TMDB_URL}/movie/popular`, () =>
        HttpResponse.json({ status_message: "Oops" }, { status: 500 }),
      ),
    );

    await expect(fetchPopularMovies()).rejects.toThrow("status 500");
  });

  it("throws an error when the data has an unexpected shape", async () => {
    server.use(
      http.get(`${TMDB_URL}/movie/popular`, () =>
        HttpResponse.json({ something: "else" }),
      ),
    );

    await expect(fetchPopularMovies()).rejects.toThrow("unexpected shape");
  });

  it("throws an error when the network is down", async () => {
    server.use(
      http.get(`${TMDB_URL}/movie/popular`, () => HttpResponse.error()),
    );

    await expect(fetchPopularMovies()).rejects.toThrow();
  });

  it("throws a helpful error when the token is missing", async () => {
    vi.stubEnv("VITE_TMDB_TOKEN", "");

    await expect(fetchPopularMovies()).rejects.toThrow(
      "Missing VITE_TMDB_TOKEN",
    );
  });
});

describe("fetchMovieDetails", () => {
  it("returns the details of one movie", async () => {
    const movie = await fetchMovieDetails("550");

    expect(movie).toEqual(testMovieDetails);
  });

  it("throws a MovieNotFoundError when the movie does not exist", async () => {
    await expect(fetchMovieDetails("999")).rejects.toBeInstanceOf(
      MovieNotFoundError,
    );
  });

  it("throws a normal error when TMDB has a server problem", async () => {
    server.use(
      http.get(`${TMDB_URL}/movie/:id`, () =>
        HttpResponse.json({ status_message: "Oops" }, { status: 500 }),
      ),
    );

    await expect(fetchMovieDetails("550")).rejects.toThrow("status 500");
  });
});

describe("searchMovies", () => {
  it("returns the movies that match the search", async () => {
    const movies = await searchMovies("matrix");

    expect(movies).toEqual(testSearchResults);
  });

  it("sends words with spaces safely", async () => {
    const movies = await searchMovies("the matrix");

    expect(movies).toEqual(testSearchResults);
  });

  it("returns an empty list when nothing matches", async () => {
    const movies = await searchMovies("zzz");

    expect(movies).toEqual([]);
  });
});
