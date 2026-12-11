import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <div className="py-16 text-center">
      <h1 className="mb-4 text-3xl font-bold text-white">Page not found</h1>
      <p className="mb-6 text-slate-400">
        We couldn't find the page you were looking for.
      </p>
      <Link to="/" className="text-indigo-300 hover:text-indigo-200">
        Go to the home page
      </Link>
    </div>
  );
}
