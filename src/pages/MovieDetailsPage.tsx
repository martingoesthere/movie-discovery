import { Link, useParams } from "react-router";
import { useMovieDetails } from "../hooks/useMovieDetails";
import type { MovieDetails } from "../types/movie";
import { formatRuntime } from "../utils/formatRuntime";
import { NotFoundPage } from "./NotFoundPage";

import { FavoriteButton } from "../components/FavoriteButton";

const POSTER_BASE_URL = "https://image.tmdb.org/t/p/w500";

export function MovieDetailsPage() {
  const { id } = useParams();

  if (!id) {
    return <NotFoundPage />;
  }

  return <MovieDetailsContent id={id} />;
}

interface MovieDetailsContentProps {
  id: string;
}

function MovieDetailsContent({ id }: MovieDetailsContentProps) {
  const { movie, isLoading, error, notFound } = useMovieDetails(id);

  return (
    <div>
      <Link
        to="/"
        className="mb-6 inline-block text-indigo-300 hover:text-indigo-200"
      >
        ← Back to popular movies
      </Link>

      {isLoading && (
        <p role="status" className="text-slate-400">
          Loading movie...
        </p>
      )}

      {notFound && <p className="text-lg text-slate-300">Movie not found.</p>}

      {error && (
        <div
          role="alert"
          className="rounded-lg bg-rose-900/50 p-4 text-rose-200"
        >
          <p className="font-semibold">Couldn't load this movie.</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {movie && <MovieInfo movie={movie} />}
    </div>
  );
}

interface MovieInfoProps {
  movie: MovieDetails;
}

function MovieInfo({ movie }: MovieInfoProps) {
  const year = movie.release_date ? movie.release_date.slice(0, 4) : null;
  const runtime = formatRuntime(movie.runtime);
  const rating =
    movie.vote_average > 0 ? `★ ${movie.vote_average.toFixed(1)}` : "Not rated";
  const details = [year, runtime, rating]
    .filter((part) => part !== null)
    .join(" · ");

  return (
    <article className="flex flex-col gap-8 md:flex-row">
      {movie.poster_path ? (
        <img
          src={`${POSTER_BASE_URL}${movie.poster_path}`}
          alt={`Poster of ${movie.title}`}
          className="w-64 shrink-0 self-start rounded-lg shadow-lg"
        />
      ) : (
        <div className="flex aspect-[2/3] w-64 shrink-0 items-center justify-center rounded-lg bg-slate-700 text-slate-400">
          No poster
        </div>
      )}

      <div>
        <div className="flex items-start gap-4">
          <h1 className="text-3xl font-bold text-white">{movie.title}</h1>
          <FavoriteButton movie={movie} />
        </div>
        <p className="mt-2 text-slate-400">{details}</p>

        {movie.genres.length > 0 && (
          <ul aria-label="Genres" className="mt-4 flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <li
                key={genre.id}
                className="rounded-full bg-slate-700 px-3 py-1 text-sm text-slate-200"
              >
                {genre.name}
              </li>
            ))}
          </ul>
        )}

        <p className="mt-6 max-w-2xl leading-relaxed text-slate-300">
          {movie.overview || "No summary available."}
        </p>
      </div>
    </article>
  );
}
