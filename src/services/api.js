// TheMealDB: https://www.themealdb.com/api.php

export async function searchByIngredient(ingredient) {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(
      ingredient
    )}`
  );
  if (!res.ok) throw new Error("Network error");
  return res.json();
}

export async function getRandomRecipe() {
  const res = await fetch("https://www.themealdb.com/api/json/v1/1/random.php");
  if (!res.ok) throw new Error("Network error");
  return res.json();
}
