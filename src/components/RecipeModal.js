import React, { useEffect, useState } from "react";

const RecipeModal = ({ recipeId, onClose }) => {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
        );
        const data = await res.json();
        if (data.meals) {
          setRecipe(data.meals[0]);
        }
      } catch (err) {
        console.error("Failed to fetch recipe details:", err);
      } finally {
        setLoading(false);
      }
    };

    if (recipeId) fetchRecipe();
  }, [recipeId]);

  if (!recipeId) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full"
        >
          ✕
        </button>

        {loading ? (
          <p className="text-center text-gray-600">Loading recipe...</p>
        ) : (
          recipe && (
            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-800">
                {recipe.strMeal}
              </h2>
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />

              <p className="text-gray-700 mb-4">
                <strong>Category:</strong> {recipe.strCategory} |{" "}
                <strong>Area:</strong> {recipe.strArea}
              </p>

              <h3 className="text-xl font-semibold mb-2">Ingredients</h3>
              <ul className="list-disc list-inside mb-4 text-gray-700">
                {Array.from({ length: 20 }, (_, i) => i + 1)
                  .map((i) => ({
                    ingredient: recipe[`strIngredient${i}`],
                    measure: recipe[`strMeasure${i}`],
                  }))
                  .filter((item) => item.ingredient && item.ingredient.trim())
                  .map((item, index) => (
                    <li key={index}>
                      {item.ingredient} - {item.measure}
                    </li>
                  ))}
              </ul>

              <h3 className="text-xl font-semibold mb-2">Instructions</h3>
              <p className="text-gray-700 whitespace-pre-line">
                {recipe.strInstructions}
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default RecipeModal;
