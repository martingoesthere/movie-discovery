import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "../hooks/useAuth";

interface ProtectedRouteProps {
  children: ReactNode;
  message: string;
}

export function ProtectedRoute({ children, message }: ProtectedRouteProps) {
  const { user } = useAuth();
  const location = useLocation();

  if (user === null) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname + location.search, message }}
      />
    );
  }

  return children;
}
