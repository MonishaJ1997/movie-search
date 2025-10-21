import React, { useState, useEffect } from "react";
import useDebounce from "../hooks/useDebounce";
import useFetchMovies from "../hooks/useFetchMovies";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const debounced = useDebounce(query, 400);
  const { results, total_pages, loading, error } = useFetchMovies(debounced, page);

  useEffect(() => setPage(1), [debounced]);

  return (
    <div className="p-4">
      <div className="max-w-xl mx-auto mb-6">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies..."
          className="w-full border rounded p-2"
        />
      </div>

      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-600">{error}</p>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {results.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>

      <Pagination page={page} setPage={setPage} totalPages={total_pages} />
    </div>
  );
}
