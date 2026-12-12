import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useLocation } from "react-router";
import { MovieGrid } from "./MovieGrid";
import { renderWithProviders } from "../test/renderWithProviders";
import { testMovies } from "../test/server";

function ShowAddress() {
  const location = useLocation();
  return <p data-testid="address">{location.pathname}</p>;
}

describe("MovieGrid", () => {
  it("shows one link per movie, each going to its movie page", () => {
    renderWithProviders(<MovieGrid movies={testMovies} />);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute("href", "/movie/550");
    expect(links[1]).toHaveAttribute("href", "/movie/603");
  });

  it("saves a movie with the heart without opening its page", async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <>
        <MovieGrid movies={testMovies} />
        <ShowAddress />
      </>,
    );

    await user.click(
      screen.getByRole("button", { name: "Add Fight Club to favorites" }),
    );

    expect(
      screen.getByRole("button", { name: "Remove Fight Club from favorites" }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("address")).toHaveTextContent("/");
  });
});
