import React from "react";
import { Heart } from "lucide-react";

export default function RecipeCard({ recipe, isFavorite, onToggleFavorite }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition">
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800">{recipe.strMeal}</h2>
        <button
          onClick={() => onToggleFavorite(recipe)}
          className={`mt-3 inline-flex items-center gap-2 px-3 py-2 rounded-lg ${
            isFavorite ? "bg-red-500 text-white" : "bg-gray-100 text-gray-700"
          }`}
        >
          <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
          {isFavorite ? "Remove Favorite" : "Add to Favorites"}
        </button>
      </div>
    </div>
  );
}
