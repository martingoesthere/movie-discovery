import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { MovieGrid } from "./MovieGrid";
import { testMovies } from "../test/server";

describe("MovieGrid", () => {
  it("shows one link per movie, each going to its movie page", () => {
    render(
      <MemoryRouter>
        <MovieGrid movies={testMovies} />
      </MemoryRouter>,
    );

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute("href", "/movie/550");
    expect(links[1]).toHaveAttribute("href", "/movie/603");
  });
});
