import { useId, useState, type FormEvent } from "react";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "../hooks/useAuth";

const MIN_PASSWORD_LENGTH = 4;

interface RedirectInfo {
  from: string;
  message: string | null;
}

function readRedirectInfo(state: unknown): RedirectInfo {
  if (
    typeof state === "object" &&
    state !== null &&
    "from" in state &&
    typeof state.from === "string"
  ) {
    const message =
      "message" in state && typeof state.message === "string"
        ? state.message
        : null;

    return { from: state.from, message };
  }

  return { from: "/", message: null };
}

export function LoginPage() {
  const { user, login } = useAuth();
  const location = useLocation();
  const { from, message } = readRedirectInfo(location.state);

  if (user !== null) {
    return <Navigate to={from} replace />;
  }

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="mb-2 text-2xl font-bold text-white">Log in</h1>
      {message && <p className="mb-4 text-slate-300">{message}</p>}
      <LoginForm onLogin={login} />
      <p className="mt-4 text-sm text-slate-500">
        ℹ️ This is a demo login. Any name works, with a password of{" "}
        {MIN_PASSWORD_LENGTH}+ characters.
      </p>
    </div>
  );
}

interface LoginFormProps {
  onLogin: (name: string) => void;
}

function LoginForm({ onLogin }: LoginFormProps) {
  const nameId = useId();
  const passwordId = useId();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (name.trim() === "") {
      setError("Please enter your name.");
      return;
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }

    setError(null);
    onLogin(name);
  }

  const inputClass =
    "w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-white focus:border-indigo-500 focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-lg border border-slate-700 bg-slate-800/50 p-6"
    >
      <div>
        <label
          htmlFor={nameId}
          className="mb-1 block text-sm font-medium text-slate-300"
        >
          Name
        </label>
        <input
          id={nameId}
          type="text"
          autoComplete="username"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label
          htmlFor={passwordId}
          className="mb-1 block text-sm font-medium text-slate-300"
        >
          Password
        </label>
        <input
          id={passwordId}
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className={inputClass}
        />
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-rose-400">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full rounded-md bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700"
      >
        Log in
      </button>
    </form>
  );
}
