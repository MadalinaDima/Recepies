export default async function fetchMealsByCategory(category) {
  try {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    const json = await res.json();
    return json.meals;
  } catch (err) {
    console.error(`Eroare la fetch pentru ${category}:`, err);
    return [];
  }
}


