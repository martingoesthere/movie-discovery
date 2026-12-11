import { Link } from "react-router";

export function Navbar() {
  return (
    <header className="border-b border-slate-800 bg-slate-950 px-8 py-4">
      <Link
        to="/"
        className="text-2xl font-bold text-white hover:text-indigo-300"
      >
        🎬 Movie Discovery
      </Link>
    </header>
  );
}
