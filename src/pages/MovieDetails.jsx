import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useFavorites } from "../context/FavoritesContext";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_KEY;
const IMG_BASE = "https://image.tmdb.org/t/p/w342";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { favorites, toggleFavorite } = useFavorites();

  useEffect(() => {
    let cancel = false;
    async function fetchMovie() {
      try {
        const res = await axios.get(`${BASE_URL}/movie/${id}`, {
          params: { api_key: API_KEY },
        });
        if (!cancel) setMovie(res.data);
      } catch (err) {
        if (!cancel) setError(err.message);
      } finally {
        if (!cancel) setLoading(false);
      }
    }
    fetchMovie();
    return () => (cancel = true);
  }, [id]);

  if (loading) return <p className="p-4">Loading...</p>;
  if (error) return <p className="p-4 text-red-600">{error}</p>;
  if (!movie) return <p className="p-4">Not found</p>;

  const isFav = !!favorites[movie.id];

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <div className="flex flex-col md:flex-row gap-4">
        {movie.poster_path && (
          <img
            src={`${IMG_BASE}${movie.poster_path}`}
            alt={movie.title}
            className="w-60 rounded"
            loading="lazy"
          />
        )}
        <div>
          <h1 className="text-2xl font-bold">
            {movie.title}{" "}
            <button onClick={() => toggleFavorite(movie)}>{isFav ? "★" : "☆"}</button>
          </h1>
          <p className="text-sm text-gray-600">
            {movie.release_date} • {movie.runtime} min
          </p>
          <p className="mt-4">{movie.overview}</p>
        </div>
      </div>
    </div>
  );
}
