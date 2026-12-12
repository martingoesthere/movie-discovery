import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FavoriteButton } from "./FavoriteButton";
import { renderWithProviders } from "../test/renderWithProviders";
import { testMovies } from "../test/server";

describe("FavoriteButton", () => {
  it("offers to add a movie that is not saved yet", () => {
    renderWithProviders(<FavoriteButton movie={testMovies[0]} />);

    expect(
      screen.getByRole("button", { name: "Add Fight Club to favorites" }),
    ).toHaveTextContent("🤍");
  });

  it("switches to remove after it is clicked", async () => {
    const user = userEvent.setup();
    renderWithProviders(<FavoriteButton movie={testMovies[0]} />);

    await user.click(
      screen.getByRole("button", { name: "Add Fight Club to favorites" }),
    );

    expect(
      screen.getByRole("button", { name: "Remove Fight Club from favorites" }),
    ).toHaveTextContent("❤️");
  });
});
