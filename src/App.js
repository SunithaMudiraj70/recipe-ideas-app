import React, { useState } from "react";
import "./App.css";
import RecipeModal from "./components/RecipeModal";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [selectedRecipeId, setSelectedRecipeId] = useState(null);

  // 🔍 Search recipes by ingredient
  const searchRecipes = async (ingredient) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );
      const data = await res.json();
      if (data.meals) {
        setRecipes(data.meals);
      } else {
        setRecipes([]);
        setError("No recipes found for that ingredient.");
      }
    } catch (err) {
      setError("Failed to fetch recipes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // 🎲 Get a random recipe
  const fetchRandomRecipe = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/random.php"
      );
      const data = await res.json();
      if (data.meals) {
        setRecipes(data.meals);
      }
    } catch (err) {
      setError("Failed to fetch random recipe.");
    } finally {
      setLoading(false);
    }
  };

  // ❤️ Toggle favorites
  const toggleFavorite = (recipe) => {
    setFavorites((prev) =>
      prev.some((fav) => fav.idMeal === recipe.idMeal)
        ? prev.filter((fav) => fav.idMeal !== recipe.idMeal)
        : [...prev, recipe]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          🍳 Taylor's Kitchen Helper
        </h1>

        {/* Search Bar */}
        <div className="flex justify-center mb-6">
          <input
            type="text"
            placeholder="Search by ingredient..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border p-2 rounded-l-lg w-64"
          />
          <button
            onClick={() => searchRecipes(searchTerm)}
            className="bg-orange-500 text-white px-4 py-2 rounded-r-lg"
          >
            Search
          </button>
        </div>

        {/* Random Button */}
        <div className="flex justify-center mb-6">
          <button
            onClick={fetchRandomRecipe}
            className="bg-purple-500 text-white px-6 py-2 rounded-lg"
          >
            Surprise Me!
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <p className="text-center text-red-600 font-medium mb-4">{error}</p>
        )}

        {/* Loading */}
        {loading && <p className="text-center text-gray-600">Loading...</p>}

        {/* Recipe Results */}
        {!loading && recipes.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">🍲 Results</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {recipes.map((recipe) => (
                <div
                  key={recipe.idMeal}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="relative">
                    <img
                      src={recipe.strMealThumb}
                      alt={recipe.strMeal}
                      className="w-full h-48 object-cover"
                    />
                    <button
                      onClick={() => toggleFavorite(recipe)}
                      className="absolute top-3 right-3 bg-white bg-opacity-70 hover:bg-red-500 hover:text-white p-2 rounded-full"
                    >
                      {favorites.some((fav) => fav.idMeal === recipe.idMeal)
                        ? "❤️"
                        : "🤍"}
                    </button>
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2 text-gray-800">
                      {recipe.strMeal}
                    </h3>
                    <button
                      onClick={() => setSelectedRecipeId(recipe.idMeal)}
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-lg font-medium"
                    >
                      View Recipe
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Favorites Section */}
        {favorites.length > 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">⭐ Favorites</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favorites.map((fav) => (
                <div
                  key={fav.idMeal}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="relative">
                    <img
                      src={fav.strMealThumb}
                      alt={fav.strMeal}
                      className="w-full h-40 object-cover"
                    />
                    <button
                      onClick={() => toggleFavorite(fav)}
                      className="absolute top-3 right-3 bg-white bg-opacity-70 hover:bg-red-500 hover:text-white p-2 rounded-full"
                    >
                      ❤️
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg text-gray-800">
                      {fav.strMeal}
                    </h3>
                    <button
                      onClick={() => setSelectedRecipeId(fav.idMeal)}
                      className="w-full mt-2 bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-lg font-medium"
                    >
                      View Recipe
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal for Recipe Details */}
        {selectedRecipeId && (
          <RecipeModal
            recipeId={selectedRecipeId}
            onClose={() => setSelectedRecipeId(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
