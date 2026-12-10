import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MovieCard } from "./MovieCard";
import type { Movie } from "../types/movie";

const sampleMovie: Movie = {
  id: 550,
  title: "Fight Club",
  overview: "An insomniac office worker forms an underground club.",
  poster_path: "/poster123.jpg",
  release_date: "1999-10-15",
  vote_average: 8.433,
};

describe("MovieCard", () => {
  it("shows the movie title", () => {
    render(<MovieCard movie={sampleMovie} />);

    expect(
      screen.getByRole("heading", { name: "Fight Club" }),
    ).toBeInTheDocument();
  });

  it("shows only the year of the release date", () => {
    render(<MovieCard movie={sampleMovie} />);

    expect(screen.getByText("1999")).toBeInTheDocument();
  });

  it("shows the rating with one decimal", () => {
    render(<MovieCard movie={sampleMovie} />);

    expect(screen.getByText("★ 8.4")).toBeInTheDocument();
  });

  it("shows the poster with the full image address and alt text", () => {
    render(<MovieCard movie={sampleMovie} />);

    const poster = screen.getByRole("img", { name: "Poster of Fight Club" });
    expect(poster).toHaveAttribute(
      "src",
      "https://image.tmdb.org/t/p/w342/poster123.jpg",
    );
  });

  it('shows "No poster" when the movie has no poster', () => {
    render(<MovieCard movie={{ ...sampleMovie, poster_path: null }} />);

    expect(screen.getByText("No poster")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it('shows "Unknown year" when there is no release date', () => {
    render(<MovieCard movie={{ ...sampleMovie, release_date: "" }} />);

    expect(screen.getByText("Unknown year")).toBeInTheDocument();
  });

  it('shows "Not rated" when the movie has no votes yet', () => {
    render(<MovieCard movie={{ ...sampleMovie, vote_average: 0 }} />);

    expect(screen.getByText("Not rated")).toBeInTheDocument();
    expect(screen.queryByText(/★/)).not.toBeInTheDocument();
  });
});
