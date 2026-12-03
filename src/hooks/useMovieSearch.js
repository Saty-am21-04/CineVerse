import { useState, useCallback } from "react";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const API_URL = API_KEY ? `https://www.omdbapi.com?apikey=${API_KEY}` : null;
const MISSING_KEY_ERROR =
  "OMDb API key is missing. Add VITE_OMDB_API_KEY to your .env file.";

export const useMovieSearch = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  const searchMovies = useCallback(async (title) => {
    const query = title?.trim();
    if (!query) return;

    if (!API_URL) {
      setMovies([]);
      setError(MISSING_KEY_ERROR);
      return;
    }

    setLoading(true);
    setError(null);
    setSuggestions([]);

    try {
      const response = await fetch(
        `${API_URL}&s=${encodeURIComponent(query)}`
      );
      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setMovies([]);
        setError(data.Error || "No movies found.");
      }
    } catch {
      setMovies([]);
      setError("Something went wrong while fetching movies. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMovieDetails = useCallback(async (id) => {
    if (!id || !API_URL) return;

    try {
      const response = await fetch(
        `${API_URL}&i=${encodeURIComponent(id)}`
      );
      const data = await response.json();
      if (data.Response === "True") {
        setSelectedMovie(data);
      } else {
        setError(data.Error || "Could not load movie details.");
      }
    } catch {
      setError("Failed to load movie details. Please try again.");
    }
  }, []);

  const fetchSuggestions = useCallback(async (query) => {
    const trimmed = query?.trim() || "";
    if (trimmed.length < 3 || !API_URL) {
      setSuggestions([]);
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}&s=${encodeURIComponent(trimmed)}`
      );
      const data = await response.json();
      if (data.Response === "True" && data.Search) {
        setSuggestions(data.Search.slice(0, 5));
      } else {
        setSuggestions([]);
      }
    } catch {
      setSuggestions([]);
    }
  }, []);

  const clearSelectedMovie = useCallback(() => setSelectedMovie(null), []);
  const clearSuggestions = useCallback(() => setSuggestions([]), []);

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
    clearSuggestions,
  };
};
