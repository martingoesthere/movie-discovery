import { describe, it, expect } from "vitest";
import { loadUser, saveUser, USER_KEY } from "./authStorage";

describe("loadUser", () => {
  it("returns null when nobody is saved", () => {
    expect(loadUser()).toBeNull();
  });

  it("returns the saved user", () => {
    localStorage.setItem(USER_KEY, JSON.stringify({ name: "Martin" }));

    expect(loadUser()).toEqual({ name: "Martin" });
  });

  it("returns null when the saved text is not valid JSON", () => {
    localStorage.setItem(USER_KEY, "not json");

    expect(loadUser()).toBeNull();
  });

  it("returns null when the saved data has the wrong shape", () => {
    localStorage.setItem(USER_KEY, '{"name":42}');

    expect(loadUser()).toBeNull();
  });
});

describe("saveUser", () => {
  it("saves a user that can be loaded back", () => {
    saveUser({ name: "Martin" });

    expect(loadUser()).toEqual({ name: "Martin" });
  });

  it("removes the saved user when given null", () => {
    saveUser({ name: "Martin" });
    saveUser(null);

    expect(localStorage.getItem(USER_KEY)).toBeNull();
  });
});
