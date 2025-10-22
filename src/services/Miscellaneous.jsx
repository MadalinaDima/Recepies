import React, { useState, useEffect } from "react";
import fetchMealsByCategory from "../services/fetchByCategory";
import { useNavigate } from "react-router-dom";

const Miscellaneous = () => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMealsByCategory("Miscellaneous").then((data) => {
      setMeals(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Se incarca...</p>;

  return (
    <div className="card-container">
      {meals.map((meal) => (
        <div
          className="card"
          key={meal.idMeal}
          onClick={() => navigate(`/details/${meal.idMeal}`)}
          style={{ cursor: "pointer" }}
        >
          <img src={meal.strMealThumb} alt={meal.strMeal} />
          <h3>{meal.strMeal}</h3>
        </div>
      ))}
    </div>
  );
};
export default Miscellaneous;
