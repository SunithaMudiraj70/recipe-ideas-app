import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import RecipeCard from "./components/RecipeCard";
import Favorites from "./components/Favorites";
import Loader from "./components/Loader";
import { searchByIngredient, getRandomRecipe } from "./services/api";
import { logEvent } from "./utils/logger";
import "./App.css";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState([]);

  // Load favorites on first render
  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch {
        localStorage.removeItem("favorites");
      }
    }
  }, []);

  // Persist favorites
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const handleSearch = async (ingredient) => {
    if (!ingredient?.trim()) {
      setError("Please enter an ingredient.");
      setRecipes([]);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await searchByIngredient(ingredient.trim());
      if (data?.meals?.length) {
        setRecipes(data.meals);
        logEvent(`Search: ${ingredient}`);
      } else {
        setRecipes([]);
        setError("No recipes found for that ingredient.");
      }
    } catch (e) {
      setRecipes([]);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRandom = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getRandomRecipe();
      if (data?.meals) {
        setRecipes(data.meals);
        logEvent("Random recipe fetched");
      }
    } catch (e) {
      setError("Failed to fetch a random recipe.");
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (recipe) => {
    const exists = favorites.some((f) => f.idMeal === recipe.idMeal);
    const next = exists
      ? favorites.filter((f) => f.idMeal !== recipe.idMeal)
      : [...favorites, recipe];
    setFavorites(next);
    logEvent(`${exists ? "Removed" : "Added"} favorite: ${recipe.strMeal}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <Header onSearch={handleSearch} onRandom={handleRandom} />
      <div className="container mx-auto px-6 py-8">
        {error && (
          <div className="bg-red-100 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {loading && <Loader />}

        {!loading && recipes.length > 0 && (
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {recipes.map((r) => (
              <RecipeCard
                key={r.idMeal}
                recipe={r}
                isFavorite={favorites.some((f) => f.idMeal === r.idMeal)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}

        <Favorites favorites={favorites} onToggleFavorite={toggleFavorite} />
      </div>
    </div>
  );
}
