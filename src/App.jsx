import { useState, useEffect, useRef } from "react";
import MovieCard from "./components/MovieCard";
import MovieModal from "./components/MovieModal";
import { useMovieSearch } from "./hooks/useMovieSearch";
import { getPosterUrl, handlePosterError } from "./utils/poster";

const DEFAULT_QUERY = "Batman";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchContainerRef = useRef(null);

  const {
    movies,
    loading,
    error,
    selectedMovie,
    suggestions,
    searchMovies,
    fetchMovieDetails,
    fetchSuggestions,
    clearSelectedMovie,
    clearSuggestions,
  } = useMovieSearch();

  useEffect(() => {
    searchMovies(DEFAULT_QUERY);
  }, [searchMovies]);

  useEffect(() => {
    const trimmed = searchTerm.trim();
    if (!trimmed) {
      clearSuggestions();
      return;
    }

    const delayDebounceFn = setTimeout(() => {
      fetchSuggestions(trimmed);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, fetchSuggestions, clearSuggestions]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (query = searchTerm) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setShowSuggestions(false);
    clearSuggestions();
    searchMovies(trimmed);
  };

  const handleSuggestionClick = (title) => {
    setSearchTerm(title);
    handleSearch(title);
  };

  const handleResetHome = () => {
    setSearchTerm("");
    setShowSuggestions(false);
    clearSuggestions();
    searchMovies(DEFAULT_QUERY);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center py-10 px-4">
      <h1
        className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 mb-8 cursor-pointer"
        onClick={handleResetHome}
      >
        CineVerse
      </h1>

      {/* SEARCH BAR */}
      <div ref={searchContainerRef} className="relative w-full max-w-lg mb-10">
        <div className="flex gap-2 bg-gray-800 p-2 rounded-full shadow-xl border border-gray-700 z-20 relative">
          <input
            type="text"
            aria-label="Search for movies"
            placeholder="Search for movies..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => {
              if (suggestions.length > 0) setShowSuggestions(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
              if (e.key === "Escape") setShowSuggestions(false);
            }}
            className="flex-1 bg-transparent text-white outline-none px-4 text-lg"
          />
          <button
            type="button"
            onClick={() => handleSearch()}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-bold transition"
          >
            Search
          </button>
        </div>

        {showSuggestions && suggestions.length > 0 && (
          <ul className="absolute top-full left-0 right-0 bg-gray-800 border border-gray-700 rounded-lg mt-2 overflow-hidden z-10 shadow-2xl">
            {suggestions.map((movie) => (
              <li
                key={movie.imdbID}
                onClick={() => handleSuggestionClick(movie.Title)}
                className="p-3 hover:bg-gray-700 cursor-pointer text-gray-200 border-b border-gray-700 last:border-none flex items-center gap-3 transition-colors"
              >
                <img
                  src={getPosterUrl(movie.Poster)}
                  alt=""
                  onError={handlePosterError}
                  className="w-8 h-12 object-cover rounded"
                />

                <div className="flex flex-col">
                  <span className="font-bold">{movie.Title}</span>
                  <span className="text-xs text-gray-400">{movie.Year}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* MOVIE GRID */}
      {loading ? (
        <div className="flex justify-center items-center mt-20">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-red-600"></div>
        </div>
      ) : movies?.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-6xl">
          {movies.map((movie, index) => (
            <div
              className="cursor-pointer"
              key={`${movie.imdbID}-${index}`}
              onClick={() => fetchMovieDetails(movie.imdbID)}
            >
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center mt-10">
          <p className="text-white text-xl">
            {error || 'No movies found. Try searching for "Spiderman"!'}
          </p>
        </div>
      )}

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={clearSelectedMovie} />
      )}
    </div>
  );
};

export default App;
