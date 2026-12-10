import { MovieCard } from "./components/MovieCard";
import { useMovies } from "./hooks/useMovies";

function App() {
  const { movies, isLoading, error } = useMovies();

  return (
    <main className="min-h-screen bg-slate-900 p-8">
      <h1 className="mb-6 text-3xl font-bold text-white">🎬 Movie Discovery</h1>
      <h2 className="mb-4 text-xl font-semibold text-slate-300">
        Popular right now
      </h2>

      {isLoading && (
        <p role="status" className="text-slate-400">
          Loading movies...
        </p>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg bg-rose-900/50 p-4 text-rose-200"
        >
          <p className="font-semibold">Couldn't load movies.</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {!isLoading && !error && movies.length === 0 && (
        <p className="text-slate-400">No movies found.</p>
      )}

      {movies.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </main>
  );
}

export default App;

// import { useEffect, useState } from "react";
// import { fetchPopularMovies } from "./api/tmdb";
// import { MovieCard } from "./components/MovieCard";
// import type { Movie } from "./types/movie";

// function App() {
//   const [movies, setMovies] = useState<Movie[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     let ignore = false;

//     fetchPopularMovies()
//       .then((results) => {
//         if (!ignore) {
//           setMovies(results);
//         }
//       })
//       .catch((err: unknown) => {
//         if (!ignore) {
//           setError(err instanceof Error ? err.message : "Unknown error");
//         }
//       })
//       .finally(() => {
//         if (!ignore) {
//           setIsLoading(false);
//         }
//       });

//     return () => {
//       ignore = true;
//     };
//   }, []);

//   return (
//     <main className="min-h-screen bg-slate-900 p-8">
//       <h1 className="mb-6 text-3xl font-bold text-white">🎬 Movie Discovery</h1>
//       <h2 className="mb-4 text-xl font-semibold text-slate-300">
//         Popular right now
//       </h2>

//       {isLoading && (
//         <p role="status" className="text-slate-400">
//           Loading movies...
//         </p>
//       )}

//       {error && (
//         <div
//           role="alert"
//           className="rounded-lg bg-rose-900/50 p-4 text-rose-200"
//         >
//           <p className="font-semibold">Couldn't load movies.</p>
//           <p className="text-sm">{error}</p>
//         </div>
//       )}

//       {!isLoading && !error && movies.length === 0 && (
//         <p className="text-slate-400">No movies found.</p>
//       )}

//       {movies.length > 0 && (
//         <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
//           {movies.map((movie) => (
//             <MovieCard key={movie.id} movie={movie} />
//           ))}
//         </div>
//       )}
//     </main>
//   );
// }

// export default App;
