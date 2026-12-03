import { useEffect } from "react";
import { getPosterUrl, handlePosterError } from "../utils/poster";

const MovieModal = ({ movie, onClose }) => {
  useEffect(() => {
    if (!movie) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [movie, onClose]);

  if (!movie) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="movie-modal-title"
    >
      <div
        className="bg-gray-900 rounded-lg max-w-4xl w-full flex flex-col md:flex-row overflow-hidden shadow-2xl border border-gray-700 relative animate-fadeIn max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl z-10 font-bold bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center transition"
        >
          &times;
        </button>

        <div className="md:w-1/3 bg-gray-800 shrink-0">
          <img
            src={getPosterUrl(movie.Poster)}
            alt={movie.Title}
            onError={handlePosterError}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:w-2/3 p-8 text-gray-300 flex flex-col justify-center">
          <h2 id="movie-modal-title" className="text-4xl font-bold text-white mb-2">
            {movie.Title}
          </h2>

          <div className="flex flex-wrap items-center gap-3 mb-6 text-sm">
            {movie.imdbRating && movie.imdbRating !== "N/A" && (
              <span className="bg-yellow-600 text-black px-2 py-1 rounded font-bold">
                {movie.imdbRating} IMDb
              </span>
            )}
            {movie.Year && movie.Year !== "N/A" && (
              <span className="border border-gray-500 px-2 py-1 rounded">
                {movie.Year}
              </span>
            )}
            {movie.Runtime && movie.Runtime !== "N/A" && (
              <span className="border border-gray-500 px-2 py-1 rounded">
                {movie.Runtime}
              </span>
            )}
            {movie.Genre && movie.Genre !== "N/A" && (
              <span className="text-gray-400">{movie.Genre}</span>
            )}
          </div>

          {movie.Plot && movie.Plot !== "N/A" && (
            <p className="text-lg leading-relaxed italic mb-6 text-gray-100">
              "{movie.Plot}"
            </p>
          )}

          <div className="space-y-2 text-sm">
            <p>
              <span className="text-yellow-500 font-bold">Director: </span>
              {movie.Director}
            </p>
            <p>
              <span className="text-yellow-500 font-bold">Actors: </span>
              {movie.Actors}
            </p>
            <p>
              <span className="text-yellow-500 font-bold">Awards: </span>
              {movie.Awards}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
