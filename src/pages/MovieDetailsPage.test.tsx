import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { http, HttpResponse } from "msw";
import { MovieDetailsPage } from "./MovieDetailsPage";
import { server, TMDB_URL } from "../test/server";

function renderPage(id: string) {
  render(
    <MemoryRouter initialEntries={[`/movie/${id}`]}>
      <Routes>
        <Route path="/movie/:id" element={<MovieDetailsPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("MovieDetailsPage", () => {
  it("shows a loading message, then all the movie details", async () => {
    renderPage("550");

    expect(screen.getByRole("status")).toHaveTextContent("Loading movie...");

    expect(
      await screen.findByRole("heading", { level: 1, name: "Fight Club" }),
    ).toBeInTheDocument();
    expect(screen.getByText("1999 · 2h 19m · ★ 8.4")).toBeInTheDocument();
    expect(screen.getByText("Drama")).toBeInTheDocument();
    expect(screen.getByText("Thriller")).toBeInTheDocument();
    expect(
      screen.getByText("An insomniac office worker forms an underground club."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Poster of Fight Club" }),
    ).toHaveAttribute("src", "https://image.tmdb.org/t/p/w500/poster123.jpg");
  });

  it('shows "Movie not found." when the movie does not exist', async () => {
    renderPage("999");

    expect(await screen.findByText("Movie not found.")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("shows an error message when TMDB has a problem", async () => {
    server.use(
      http.get(`${TMDB_URL}/movie/:id`, () =>
        HttpResponse.json({ status_message: "Oops" }, { status: 500 }),
      ),
    );
    renderPage("550");

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Couldn't load this movie.",
    );
  });

  it("always has a link back to the list", () => {
    renderPage("550");

    expect(
      screen.getByRole("link", { name: /Back to popular movies/ }),
    ).toHaveAttribute("href", "/");
  });
});
