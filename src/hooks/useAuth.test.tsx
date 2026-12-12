import { describe, it, expect, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useAuth } from "./useAuth";
import { AuthProvider } from "../context/AuthProvider";
import { loadUser, saveUser } from "../utils/authStorage";

function renderAuthHook() {
  return renderHook(() => useAuth(), { wrapper: AuthProvider });
}

describe("useAuth", () => {
  it("starts logged out", () => {
    const { result } = renderAuthHook();

    expect(result.current.user).toBeNull();
  });

  it("logs in with a name", () => {
    const { result } = renderAuthHook();

    act(() => result.current.login("Martin"));

    expect(result.current.user).toEqual({ name: "Martin" });
  });

  it("logs out", () => {
    const { result } = renderAuthHook();

    act(() => result.current.login("Martin"));
    act(() => result.current.logout());

    expect(result.current.user).toBeNull();
  });

  it("saves the logged-in user to the device", () => {
    const { result } = renderAuthHook();

    act(() => result.current.login("Martin"));

    expect(loadUser()).toEqual({ name: "Martin" });
  });

  it("starts logged in when a user is saved on the device", () => {
    saveUser({ name: "Martin" });

    const { result } = renderAuthHook();

    expect(result.current.user).toEqual({ name: "Martin" });
  });

  it("throws a clear error when used outside the Provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() => renderHook(() => useAuth())).toThrow(
      "useAuth must be used inside an AuthProvider",
    );
  });
});
