import { describe, it, expect, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useFavorites } from "./useFavorites";
import { FavoritesProvider } from "../context/FavoritesProvider";
import { FAVORITES_KEY, loadFavorites } from "../utils/favoritesStorage";
import { testMovies } from "../test/server";

function renderFavoritesHook() {
  return renderHook(() => useFavorites(), { wrapper: FavoritesProvider });
}

describe("useFavorites", () => {
  it("starts with no favorites", () => {
    const { result } = renderFavoritesHook();

    expect(result.current.favorites).toEqual([]);
    expect(result.current.isFavorite(550)).toBe(false);
  });

  it("adds a movie, then removes it when toggled again", () => {
    const { result } = renderFavoritesHook();

    act(() => result.current.toggleFavorite(testMovies[0]));

    expect(result.current.favorites).toEqual([testMovies[0]]);
    expect(result.current.isFavorite(550)).toBe(true);

    act(() => result.current.toggleFavorite(testMovies[0]));

    expect(result.current.favorites).toEqual([]);
    expect(result.current.isFavorite(550)).toBe(false);
  });

  it("saves the favorites to the device", () => {
    const { result } = renderFavoritesHook();

    act(() => result.current.toggleFavorite(testMovies[1]));

    expect(loadFavorites()).toEqual([testMovies[1]]);
  });

  it("starts with the favorites saved on the device", () => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(testMovies));

    const { result } = renderFavoritesHook();

    expect(result.current.favorites).toEqual(testMovies);
  });

  it("throws a clear error when used outside the Provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() => renderHook(() => useFavorites())).toThrow(
      "useFavorites must be used inside a FavoritesProvider",
    );
  });
});
