import { useEffect, useState } from "react";
import { getPopularMovies } from "@/features/movies/services/movie.service";
import { Button } from "@/components/ui/button";

type Movie = {
  id: number;
  title: string;
  poster_path: string;
  overview: string;
};

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    getPopularMovies()
      .then((data) => setMovies(data.results))
      .catch(console.error);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
      
      {/* HEADER */}
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-red-500 tracking-wide">
          CineSpoilerS
          Favio Solorzano
        </h1>
        <p className="text-gray-400 mt-2">
          Descubre las películas más populares
        </p>
      </header>

      {/* GRID */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full h-[320px] object-cover"
            />

            <div className="p-4">
              <h3 className="font-semibold text-lg">{movie.title}</h3>

              <p className="text-sm text-gray-400 mt-2 line-clamp-3">
                {movie.overview}
              </p>

              <Button className="w-full mt-4 bg-red-600 hover:bg-red-700">
                Comprar ticket
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;