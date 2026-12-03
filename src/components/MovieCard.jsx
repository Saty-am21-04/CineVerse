import { getPosterUrl, handlePosterError } from "../utils/poster";

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:transform hover:scale-105 transition-transform duration-300">
      <div className="h-80 overflow-hidden bg-gray-900">
        <img
          src={getPosterUrl(movie.Poster)}
          alt={movie.Title}
          onError={handlePosterError}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="p-4">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          {movie.Type}
        </span>
        <h3 className="text-white text-lg font-bold mt-1 truncate">
          {movie.Title}
        </h3>
        <p className="text-yellow-500 text-sm mt-2 font-semibold">
          {movie.Year}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
