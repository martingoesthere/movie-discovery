import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FavoritesPage } from "./FavoritesPage";
import { renderWithProviders } from "../test/renderWithProviders";
import { FAVORITES_KEY } from "../utils/favoritesStorage";
import { testMovies } from "../test/server";

describe("FavoritesPage", () => {
  it("shows a message and a link home when there are no favorites", () => {
    renderWithProviders(<FavoritesPage />);

    expect(screen.getByText("No favorites yet.")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Browse popular movies" }),
    ).toHaveAttribute("href", "/");
  });

  it("shows the saved movies", () => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(testMovies));

    renderWithProviders(<FavoritesPage />);

    expect(
      screen.getByRole("heading", { name: "Fight Club" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "The Matrix" }),
    ).toBeInTheDocument();
  });

  it("removes a movie from the page when its heart is clicked", async () => {
    const user = userEvent.setup();
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(testMovies));
    renderWithProviders(<FavoritesPage />);

    await user.click(
      screen.getByRole("button", { name: "Remove Fight Club from favorites" }),
    );

    expect(
      screen.queryByRole("heading", { name: "Fight Club" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "The Matrix" }),
    ).toBeInTheDocument();
  });
});
