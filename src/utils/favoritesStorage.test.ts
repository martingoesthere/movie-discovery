import { describe, it, expect } from "vitest";
import {
  FAVORITES_KEY,
  loadFavorites,
  saveFavorites,
} from "./favoritesStorage";
import { testMovies } from "../test/server";

describe("loadFavorites", () => {
  it("returns an empty list when nothing is saved", () => {
    expect(loadFavorites()).toEqual([]);
  });

  it("returns the saved favorites", () => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(testMovies));

    expect(loadFavorites()).toEqual(testMovies);
  });

  it("returns an empty list when the saved text is not valid JSON", () => {
    localStorage.setItem(FAVORITES_KEY, "not json");

    expect(loadFavorites()).toEqual([]);
  });

  it("returns an empty list when the saved data is not a list", () => {
    localStorage.setItem(FAVORITES_KEY, '{"a":1}');

    expect(loadFavorites()).toEqual([]);
  });

  it("returns an empty list when the list contains something that is not a movie", () => {
    localStorage.setItem(FAVORITES_KEY, '[{"title":"Missing fields"}]');

    expect(loadFavorites()).toEqual([]);
  });
});

describe("saveFavorites", () => {
  it("saves favorites that can be loaded back", () => {
    saveFavorites(testMovies);

    expect(loadFavorites()).toEqual(testMovies);
  });
});
