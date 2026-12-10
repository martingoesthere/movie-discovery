import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import App from "./App";
import { server, TMDB_URL } from "./test/server";

describe("App", () => {
  it("shows a loading message, then the movies", async () => {
    render(<App />);

    expect(screen.getByRole("status")).toHaveTextContent("Loading movies...");

    expect(
      await screen.findByRole("heading", { name: "Fight Club" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "The Matrix" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("shows an error message when TMDB has a problem", async () => {
    server.use(
      http.get(`${TMDB_URL}/movie/popular`, () =>
        HttpResponse.json({ status_message: "Oops" }, { status: 500 }),
      ),
    );
    render(<App />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Couldn't load movies.",
    );
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("shows an error message when the network is down", async () => {
    server.use(
      http.get(`${TMDB_URL}/movie/popular`, () => HttpResponse.error()),
    );
    render(<App />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Couldn't load movies.",
    );
  });

  it("shows a message when there are no movies", async () => {
    server.use(
      http.get(`${TMDB_URL}/movie/popular`, () =>
        HttpResponse.json({ results: [] }),
      ),
    );
    render(<App />);

    expect(await screen.findByText("No movies found.")).toBeInTheDocument();
  });
});
