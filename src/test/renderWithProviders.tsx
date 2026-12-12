import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { AuthProvider } from "../context/AuthProvider";
import { FavoritesProvider } from "../context/FavoritesProvider";

export function renderWithProviders(ui: ReactNode, startAddress = "/") {
  return render(
    <MemoryRouter initialEntries={[startAddress]}>
      <AuthProvider>
        <FavoritesProvider>{ui}</FavoritesProvider>
      </AuthProvider>
    </MemoryRouter>,
  );
}
