import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navigationbar from "../components/Navbar";
import "../styles/RecipeView.css";

const RecipeView = () => {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => res.json())
      .then((json) => {
        setMeal(json.meals[0]);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Eroare la preluarea datelor!", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!meal) return <p>This recipe is no longer available</p>;

  return (
    <>
      <Navigationbar />
      <h2 className="title-name">{meal.strMeal}</h2>
      <section className="recipe-detalies">
        <div className="title-instr">
          <p>
            <strong>Instrucțiuni:</strong>
          </p>
          <aside>
            <p className="intructions">{meal.strInstructions}</p>
          </aside>
        </div>
        <div className="img-video">
          <img src={meal.strMealThumb} alt={meal.strMeal} />
          <p>
            <strong>Origine:</strong> {meal.strArea}
          </p>

          <a href={meal.strYoutube} target="_blank" rel="noopener noreferrer">
            Vezi video
          </a>
        </div>
      </section>
    </>
  );
};
export default RecipeView;
