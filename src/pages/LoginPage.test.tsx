import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import { Route, Routes } from "react-router";
import { LoginPage } from "./LoginPage";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { renderWithProviders } from "../test/renderWithProviders";
import { saveUser } from "../utils/authStorage";

function renderLogin(startAddress = "/login") {
  renderWithProviders(
    <Routes>
      <Route path="/" element={<h1>Home page</h1>} />
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/favorites"
        element={
          <ProtectedRoute message="Please log in to see your favorites.">
            <h1>Favorites page</h1>
          </ProtectedRoute>
        }
      />
    </Routes>,
    startAddress,
  );
}

async function fillAndSubmit(user: UserEvent, name: string, password: string) {
  if (name) {
    await user.type(screen.getByLabelText("Name"), name);
  }
  if (password) {
    await user.type(screen.getByLabelText("Password"), password);
  }
  await user.click(screen.getByRole("button", { name: "Log in" }));
}

describe("LoginPage", () => {
  it("asks for a name", async () => {
    const user = userEvent.setup();
    renderLogin();

    await fillAndSubmit(user, "", "1234");

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please enter your name.",
    );
  });

  it("asks for a password of at least 4 characters", async () => {
    const user = userEvent.setup();
    renderLogin();

    await fillAndSubmit(user, "Martin", "12");

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Password must be at least 4 characters.",
    );
  });

  it("hides the password while typing", () => {
    renderLogin();

    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "type",
      "password",
    );
  });

  it("goes to the home page after a direct login", async () => {
    const user = userEvent.setup();
    renderLogin();

    await fillAndSubmit(user, "Martin", "1234");

    expect(
      await screen.findByRole("heading", { name: "Home page" }),
    ).toBeInTheDocument();
  });

  it("goes back to the page the user wanted after logging in", async () => {
    const user = userEvent.setup();
    renderLogin("/favorites");

    expect(
      screen.getByText("Please log in to see your favorites."),
    ).toBeInTheDocument();

    await fillAndSubmit(user, "Martin", "1234");

    expect(
      await screen.findByRole("heading", { name: "Favorites page" }),
    ).toBeInTheDocument();
  });

  it("sends already logged-in users to the home page", () => {
    saveUser({ name: "Martin" });

    renderLogin();

    expect(
      screen.getByRole("heading", { name: "Home page" }),
    ).toBeInTheDocument();
  });
});
