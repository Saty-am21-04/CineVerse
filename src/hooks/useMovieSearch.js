import { useState, useEffect } from "react";

const API_URL = 'https://www.omdbapi.com?apikey=cdb8ea86';

export const useMovieSearch = () => {
    
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [suggestions, setSuggestions] = useState([]);

//   const [searchTerm, setSearchTerm] = useState('');
//   const [showSuggestions, setShowSuggestions] = useState(false);

    const searchMovies = async (title) => {
        setLoading(true);
        setError(null);
        setSuggestions([]);

        try{
            const response = await fetch(`${API_URL}&s=${title}`);
            const data = await response.json();

            if(data.Response === 'True') {
                setMovies(data.Search);
            } else {
                setMovies([]);
                setError(data.error);
            }
        } catch(err) {
            setError("Something Went Wrong!!");
        } finally {
            setLoading(false);
        }
    };
    
    const fetchMovieDetails = async (id) => {
        try {
            const response = await fetch(`${API_URL}&i=${id}`);
            const data = await response.json();
            setSelectedMovie(data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchSuggestions = async (query) => {
         if (query.length < 3) {
            setSuggestions([]);
            return;
         }
         try {
            const response = await fetch(`${API_URL}&s=${query}`);
            const data = await response.json();
            if (data.Search) {
                setSuggestions(data.Search.slice(0, 5));
            }
         } catch (err) {
             console.error(err);
         }
    };

    const clearSelectedMovie = () => setSelectedMovie(null);
    const clearSuggestions = () => setSuggestions([]);

    return {
        movies,
        loading,
        error,
        selectedMovie,
        suggestions,
        searchMovies,
        fetchMovieDetails,
        fetchSuggestions,
        clearSelectedMovie,
        clearSuggestions
    };
};