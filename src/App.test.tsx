import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { http, HttpResponse } from "msw";
import App from "./App";
import { server, TMDB_URL } from "./test/server";

function renderApp(startAddress = "/") {
  return render(
    <MemoryRouter initialEntries={[startAddress]}>
      <App />
    </MemoryRouter>,
  );
}

describe("App: home page", () => {
  it("shows a loading message, then the movies", async () => {
    renderApp();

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
    renderApp();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Couldn't load movies.",
    );
  });

  it("shows an error message when the network is down", async () => {
    server.use(
      http.get(`${TMDB_URL}/movie/popular`, () => HttpResponse.error()),
    );
    renderApp();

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
    renderApp();

    expect(await screen.findByText("No movies found.")).toBeInTheDocument();
  });
});

describe("App: navigation", () => {
  it("opens the movie page when a card is clicked", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(await screen.findByRole("link", { name: /Fight Club/ }));

    expect(
      await screen.findByRole("heading", { level: 1, name: "Fight Club" }),
    ).toBeInTheDocument();
    expect(screen.getByText("1999 · 2h 19m · ★ 8.4")).toBeInTheDocument();
  });

  it("goes back to the list with the back link", async () => {
    const user = userEvent.setup();
    renderApp("/movie/550");

    await screen.findByRole("heading", { level: 1, name: "Fight Club" });
    await user.click(
      screen.getByRole("link", { name: /Back to popular movies/ }),
    );

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Popular right now",
      }),
    ).toBeInTheDocument();
  });

  it("goes home when the app title is clicked", async () => {
    const user = userEvent.setup();
    renderApp("/movie/550");

    await user.click(screen.getByRole("link", { name: /Movie Discovery/ }));

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Popular right now",
      }),
    ).toBeInTheDocument();
  });

  it("shows the Page not found page for an unknown address", () => {
    renderApp("/hello");

    expect(
      screen.getByRole("heading", { level: 1, name: "Page not found" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Go to the home page" }),
    ).toHaveAttribute("href", "/");
  });

  it("opens the search page from the top bar", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole("link", { name: "Search" }));

    expect(
      screen.getByRole("heading", { level: 1, name: "Search" }),
    ).toBeInTheDocument();
  });
});
