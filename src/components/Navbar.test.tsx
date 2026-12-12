import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes } from "react-router";
import { Navbar } from "./Navbar";
import { renderWithProviders } from "../test/renderWithProviders";
import { saveUser } from "../utils/authStorage";

function renderNavbar(startAddress = "/") {
  renderWithProviders(
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<h1>Home page</h1>} />
        <Route path="/somewhere" element={<h1>Some page</h1>} />
      </Routes>
    </>,
    startAddress,
  );
}

describe("Navbar", () => {
  it("shows a Log in link when nobody is logged in", () => {
    renderNavbar();

    expect(screen.getByRole("link", { name: "Log in" })).toHaveAttribute(
      "href",
      "/login",
    );
    expect(
      screen.queryByRole("button", { name: "Log out" }),
    ).not.toBeInTheDocument();
  });

  it("greets the logged-in user and offers to log out", () => {
    saveUser({ name: "Martin" });

    renderNavbar();

    expect(screen.getByText("Hi, Martin")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Log out" })).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Log in" }),
    ).not.toBeInTheDocument();
  });

  it("logs out and goes to the home page", async () => {
    const user = userEvent.setup();
    saveUser({ name: "Martin" });
    renderNavbar("/somewhere");

    await user.click(screen.getByRole("button", { name: "Log out" }));

    expect(
      await screen.findByRole("heading", { name: "Home page" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Log in" })).toBeInTheDocument();
  });
});
