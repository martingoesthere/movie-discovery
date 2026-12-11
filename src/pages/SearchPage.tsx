import { useId, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router";
import { MovieGrid } from "../components/MovieGrid";
import { useMovieSearch } from "../hooks/useMovieSearch";

const MIN_QUERY_LENGTH = 2;

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim();
  const { movies, isLoading, error } = useMovieSearch(query);

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold text-white">Search</h1>

      <SearchForm
        key={query}
        initialText={query}
        onSearch={(text) => setSearchParams({ q: text })}
      />

      {query === "" && (
        <p className="text-slate-400">Type a movie name and press Search.</p>
      )}

      {isLoading && (
        <p role="status" className="text-slate-400">
          Searching...
        </p>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg bg-rose-900/50 p-4 text-rose-200"
        >
          <p className="font-semibold">Couldn't search movies.</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {query !== "" && !isLoading && !error && movies.length === 0 && (
        <p className="text-slate-400">No movies found for "{query}".</p>
      )}

      {movies.length > 0 && (
        <>
          <h2 className="mb-4 text-xl font-semibold text-slate-300">
            Results for "{query}"
          </h2>
          <MovieGrid movies={movies} />
        </>
      )}
    </>
  );
}

interface SearchFormProps {
  initialText: string;
  onSearch: (text: string) => void;
}

function SearchForm({ initialText, onSearch }: SearchFormProps) {
  const id = useId();
  const [text, setText] = useState(initialText);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanText = text.trim();

    if (cleanText === "") {
      setError("Please type a movie name.");
      return;
    }

    if (cleanText.length < MIN_QUERY_LENGTH) {
      setError(`Please type at least ${MIN_QUERY_LENGTH} characters.`);
      return;
    }

    setError(null);
    onSearch(cleanText);
  }

  return (
    <form role="search" onSubmit={handleSubmit} noValidate className="mb-6">
      <label
        htmlFor={id}
        className="mb-1 block text-sm font-medium text-slate-300"
      >
        Search movies
      </label>
      <div className="flex gap-3">
        <input
          id={id}
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="e.g. The Matrix"
          className="w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-md bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700"
        >
          Search
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm font-medium text-rose-400">
          {error}
        </p>
      )}
    </form>
  );
}
