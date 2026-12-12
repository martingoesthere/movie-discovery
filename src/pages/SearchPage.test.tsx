import { describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes, useLocation } from "react-router";
import { http, HttpResponse } from "msw";
import { SearchPage } from "./SearchPage";
import { server, TMDB_URL } from "../test/server";
import { renderWithProviders } from "../test/renderWithProviders";

function ShowAddress() {
  const location = useLocation();
  return <p data-testid="address">{location.pathname + location.search}</p>;
}

function renderSearchPage(startAddress = "/search") {
  renderWithProviders(
    <>
      <Routes>
        <Route path="/search" element={<SearchPage />} />
      </Routes>
      <ShowAddress />
    </>,
    startAddress,
  );
}

describe("SearchPage", () => {
  it("shows a hint before searching", () => {
    renderSearchPage();

    expect(
      screen.getByText("Type a movie name and press Search."),
    ).toBeInTheDocument();
  });

  it("asks for a movie name when the box is empty, without calling TMDB", async () => {
    const user = userEvent.setup();
    const searchHandler = vi.fn(() => HttpResponse.json({ results: [] }));
    server.use(http.get(`${TMDB_URL}/search/movie`, searchHandler));
    renderSearchPage();

    await user.click(screen.getByRole("button", { name: "Search" }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please type a movie name.",
    );
    expect(searchHandler).not.toHaveBeenCalled();
  });

  it("asks for at least 2 characters", async () => {
    const user = userEvent.setup();
    renderSearchPage();

    await user.type(screen.getByLabelText("Search movies"), "a");
    await user.click(screen.getByRole("button", { name: "Search" }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please type at least 2 characters.",
    );
  });

  it("shows results and puts the search in the address", async () => {
    const user = userEvent.setup();
    renderSearchPage();

    await user.type(screen.getByLabelText("Search movies"), "matrix");
    await user.click(screen.getByRole("button", { name: "Search" }));

    expect(
      await screen.findByRole("heading", { name: 'Results for "matrix"' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /The Matrix Reloaded/ }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("address")).toHaveTextContent("/search?q=matrix");
  });

  it("searches when Enter is pressed", async () => {
    const user = userEvent.setup();
    renderSearchPage();

    await user.type(screen.getByLabelText("Search movies"), "matrix{Enter}");

    expect(
      await screen.findByRole("heading", { name: 'Results for "matrix"' }),
    ).toBeInTheDocument();
  });

  it("shows the results and fills the box when opened from an address", async () => {
    renderSearchPage("/search?q=matrix");

    expect(screen.getByLabelText("Search movies")).toHaveValue("matrix");
    expect(
      await screen.findByRole("heading", { name: 'Results for "matrix"' }),
    ).toBeInTheDocument();
  });

  it("shows a message when nothing matches", async () => {
    renderSearchPage("/search?q=zzz");

    expect(
      await screen.findByText('No movies found for "zzz".'),
    ).toBeInTheDocument();
  });

  it("shows an error message when TMDB has a problem", async () => {
    server.use(
      http.get(`${TMDB_URL}/search/movie`, () =>
        HttpResponse.json({ status_message: "Oops" }, { status: 500 }),
      ),
    );
    renderSearchPage("/search?q=matrix");

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Couldn't search movies.",
    );
  });
});
