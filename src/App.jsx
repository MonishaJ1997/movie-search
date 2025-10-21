import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { FavoritesProvider } from "./context/FavoritesContext";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import FavoritesPage from "./pages/FavoritesPage";
import MovieDetails from "./pages/MovieDetails";

export default function App() {
  return (
    <Router>
      <FavoritesProvider>
        <div className="min-h-screen">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="*" element={<div className="p-4">Not found. <Link to='/'>Home</Link></div>} />
          </Routes>
        </div>
      </FavoritesProvider>
    </Router>
  );
}
