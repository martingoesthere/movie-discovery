import { describe, it, expect } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { useMovieDetails } from "./useMovieDetails";
import { server, testMovieDetails, TMDB_URL } from "../test/server";

describe("useMovieDetails", () => {
  it("starts loading, then gives back the movie", async () => {
    const { result } = renderHook(() => useMovieDetails("550"));

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.movie).toEqual(testMovieDetails);
    expect(result.current.notFound).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("says notFound when the movie does not exist", async () => {
    const { result } = renderHook(() => useMovieDetails("999"));

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.notFound).toBe(true);
    expect(result.current.movie).toBeNull();
    expect(result.current.error).toBeNull();
  });

  it("gives back an error when TMDB has a problem", async () => {
    server.use(
      http.get(`${TMDB_URL}/movie/:id`, () =>
        HttpResponse.json({ status_message: "Oops" }, { status: 500 }),
      ),
    );

    const { result } = renderHook(() => useMovieDetails("550"));

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.error).toContain("status 500");
    expect(result.current.notFound).toBe(false);
  });
});
