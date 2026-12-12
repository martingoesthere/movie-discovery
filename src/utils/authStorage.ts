import type { User } from "../types/user";

export const USER_KEY = "movie-discovery:user";

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string" &&
    value.name.trim() !== ""
  );
}

export function loadUser(): User | null {
  try {
    const saved = localStorage.getItem(USER_KEY);

    if (saved === null) {
      return null;
    }

    const parsed: unknown = JSON.parse(saved);

    return isUser(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveUser(user: User | null): void {
  try {
    if (user === null) {
      localStorage.removeItem(USER_KEY);
    } else {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    }
  } catch {
    // Storage can be full or blocked. The app keeps working; it just can't save.
  }
}
