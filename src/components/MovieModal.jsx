import React from "react";

const MovieModal = ({ movie, onClose }) => {
    if(!movie) return null;

    return (

        
        <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 p-4">
            <div className="bg-gray-900 rounded-lg max-w-4xl w-full flex flex-col md:flex-row overflow-hidden shadow-2xl border border-gray-700 relative animate-fadeIn">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl z-10 font-bold bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center">
                    &times;
                </button>

                <div className="md:w-1/3">
                <img 
                    src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/'} 
                    alt={movie.Title} 
                    className="w-full h-full object-cover" 
                />
                
                </div>

                <div className="md:w-2/3 p-8 text-gray-300 flex flex-col justify-center">
                    <h2 className="text-4xl font-bold text-white mb-2">
                        {movie.Title}
                    </h2>

                    <div className="flex flex-wrap gap-4 mb-6 text-sm">
                        <span className="bg-yellow-600 text-black px-2 py-1 rounded font-bold">{movie.imdbRating} IMDB</span>
                        <span className="border border-gray-500 px-2 py-1 rounded">{movie.Year}</span>
                        <span className="border border-gray-500 px-2 py-1 rounded">{movie.Runtime}</span>
                        <span className="text-gray-400">{movie.Genre}</span>
                    </div>

                    <p className="text-lg leading-relaxed italic mb-6 text-gray-100">
                        "{movie.Plot}"
                    </p>

                    <div className="space-y-2 text-sm">
                        <p><span className="text-yellow-500 font-bold">Director: </span>{movie.Director}</p>
                        <p><span className="text-yellow-500 font-bold">Actors: </span>{movie.Actors}</p>
                        <p><span className="text-yellow-500 font-bold">Awards: </span>{movie.Awards}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieModal;