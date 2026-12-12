import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router";
import { ProtectedRoute } from "./ProtectedRoute";
import { LoginPage } from "../pages/LoginPage";
import { renderWithProviders } from "../test/renderWithProviders";
import { saveUser } from "../utils/authStorage";

function renderSecretPage() {
  renderWithProviders(
    <Routes>
      <Route
        path="/secret"
        element={
          <ProtectedRoute message="Please log in to see the secret.">
            <h1>Secret page</h1>
          </ProtectedRoute>
        }
      />
      <Route path="/login" element={<LoginPage />} />
    </Routes>,
    "/secret",
  );
}

describe("ProtectedRoute", () => {
  it("sends logged-out users to the login page with the message", () => {
    renderSecretPage();

    expect(screen.getByRole("heading", { name: "Log in" })).toBeInTheDocument();
    expect(
      screen.getByText("Please log in to see the secret."),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Secret page" }),
    ).not.toBeInTheDocument();
  });

  it("shows the page to logged-in users", () => {
    saveUser({ name: "Martin" });

    renderSecretPage();

    expect(
      screen.getByRole("heading", { name: "Secret page" }),
    ).toBeInTheDocument();
  });
});
