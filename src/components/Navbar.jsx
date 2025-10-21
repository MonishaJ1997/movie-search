import React from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function Navbar() {
  const { favorites } = useFavorites();

  return (
    <nav className="bg-white shadow p-4 flex items-center justify-between">
      <Link to="/" className="font-bold text-xl text-blue-600">
        🎬 MovieSearch
      </Link>
      <Link to="/favorites" className="relative">
        Favorites
        <span className="ml-2 inline-block bg-blue-500 text-white text-xs px-2 py-0.5 rounded">
          {Object.keys(favorites).length}
        </span>
      </Link>
    </nav>
  );
}
