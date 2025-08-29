import React from "react";
import RecipeCard from "./RecipeCard";

export default function Favorites({ favorites, onToggleFavorite }) {
  if (!favorites.length) return null;

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">❤️ My Favorites</h2>
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {favorites.map((r) => (
          <RecipeCard
            key={r.idMeal}
            recipe={r}
            isFavorite={true}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </section>
  );
}
