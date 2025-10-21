import React from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

const IMG_BASE = "https://image.tmdb.org/t/p/w342";

export default function MovieCard({ movie }) {
  const { toggleFavorite, favorites } = useFavorites();
  const fav = favorites[movie.id];

  return (
    <div className="bg-white shadow rounded overflow-hidden hover:scale-[1.02] transition">
      <Link to={`/movie/${movie.id}`}>
        {movie.poster_path ? (
          <img
            src={`${IMG_BASE}${movie.poster_path}`}
            alt={movie.title}
            loading="lazy"
            className="w-full h-56 object-cover"
          />
        ) : (
          <div className="w-full h-56 bg-gray-200 flex items-center justify-center">
            No Image
          </div>
        )}
      </Link>
      <div className="p-2 flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold">{movie.title}</h3>
          <p className="text-xs text-gray-600">{movie.release_date}</p>
        </div>
        <button onClick={() => toggleFavorite(movie)} className="text-lg">
          {fav ? "★" : "☆"}
        </button>
      </div>
    </div>
  );
}
