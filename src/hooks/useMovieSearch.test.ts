import { describe, it, expect, vi } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { useMovieSearch } from "./useMovieSearch";
import { server, testSearchResults, TMDB_URL } from "../test/server";

describe("useMovieSearch", () => {
  it("does nothing when the query is empty", () => {
    const searchHandler = vi.fn(() => HttpResponse.json({ results: [] }));
    server.use(http.get(`${TMDB_URL}/search/movie`, searchHandler));

    const { result } = renderHook(() => useMovieSearch(""));

    expect(result.current.isLoading).toBe(false);
    expect(result.current.movies).toEqual([]);
    expect(searchHandler).not.toHaveBeenCalled();
  });

  it("starts loading, then gives back the results", async () => {
    const { result } = renderHook(() => useMovieSearch("matrix"));

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.movies).toEqual(testSearchResults);
    expect(result.current.error).toBeNull();
  });

  it("gives back an error when TMDB has a problem", async () => {
    server.use(
      http.get(`${TMDB_URL}/search/movie`, () =>
        HttpResponse.json({ status_message: "Oops" }, { status: 500 }),
      ),
    );

    const { result } = renderHook(() => useMovieSearch("matrix"));

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.error).toContain("status 500");
  });
});
