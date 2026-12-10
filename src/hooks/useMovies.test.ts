import { describe, it, expect } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { useMovies } from "./useMovies";
import { server, testMovies, TMDB_URL } from "../test/server";

describe("useMovies", () => {
  it("starts in the loading state with no movies", () => {
    const { result } = renderHook(() => useMovies());

    expect(result.current.isLoading).toBe(true);
    expect(result.current.movies).toEqual([]);
    expect(result.current.error).toBeNull();
  });

  it("gives back the movies when they arrive", async () => {
    const { result } = renderHook(() => useMovies());

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.movies).toEqual(testMovies);
    expect(result.current.error).toBeNull();
  });

  it("gives back an error when the request fails", async () => {
    server.use(
      http.get(`${TMDB_URL}/movie/popular`, () =>
        HttpResponse.json({ status_message: "Oops" }, { status: 500 }),
      ),
    );

    const { result } = renderHook(() => useMovies());

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.error).toContain("status 500");
    expect(result.current.movies).toEqual([]);
  });
});
