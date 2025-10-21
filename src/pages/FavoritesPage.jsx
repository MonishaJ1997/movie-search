import React from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

const IMG_BASE = "https://image.tmdb.org/t/p/w342";

export default function FavoritesPage() {
  const { favorites, toggleFavorite } = useFavorites();
  const list = Object.values(favorites);

  if (list.length === 0) return <p className="p-4">No favorites yet.</p>;

  return (
    <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {list.map((m) => (
        <div key={m.id} className="bg-white shadow rounded overflow-hidden">
          <Link to={`/movie/${m.id}`}>
            {m.poster_path ? (
              <img
                src={`${IMG_BASE}${m.poster_path}`}
                alt={m.title}
                className="w-full h-56 object-cover"
              />
            ) : (
              <div className="w-full h-56 bg-gray-200 flex items-center justify-center">
                No Image
              </div>
            )}
          </Link>
          <div className="p-2 flex items-start justify-between">
            <h3 className="text-sm font-semibold">{m.title}</h3>
            <button onClick={() => toggleFavorite(m)} className="text-sm">
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
