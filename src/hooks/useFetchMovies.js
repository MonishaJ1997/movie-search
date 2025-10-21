import { useState, useEffect } from "react";
import axios from "axios";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_KEY;

export default function useFetchMovies(query, page) {
  const [data, setData] = useState({ results: [], total_pages: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancel = false;

    async function fetchMovies() {
      setLoading(true);
      try {
        const endpoint = query ? "/search/movie" : "/movie/popular";
        const res = await axios.get(`${BASE_URL}${endpoint}`, {
          params: { api_key: API_KEY, query, page },
        });
        if (!cancel) setData(res.data);
      } catch (err) {
        if (!cancel) setError(err.message);
      } finally {
        if (!cancel) setLoading(false);
      }
    }

    fetchMovies();
    return () => (cancel = true);
  }, [query, page]);

  return { ...data, loading, error };
}
