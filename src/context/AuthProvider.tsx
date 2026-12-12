import { useEffect, useState, type ReactNode } from "react";
import type { User } from "../types/user";
import { loadUser, saveUser } from "../utils/authStorage";
import { AuthContext } from "./authContext";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(loadUser);

  useEffect(() => {
    saveUser(user);
  }, [user]);

  function login(name: string): void {
    setUser({ name: name.trim() });
  }

  function logout(): void {
    setUser(null);
  }

  return <AuthContext value={{ user, login, logout }}>{children}</AuthContext>;
}
