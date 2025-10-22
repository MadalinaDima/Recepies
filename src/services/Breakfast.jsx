import React, { useEffect, useState } from "react";
import fetchMealsByCategory from "./fetchByCategory";
import { useNavigate } from "react-router-dom";

const Breakfast = () => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMealsByCategory("Chicken").then((data) => {
      setMeals(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Se incarca...</p>;
  return (
    <div className="card-cotainer">
      {meals.map((meal) => (
        <div
          className="card"
          key={meal.idMeal}
          onClick={() => navigate(`/details/${meal.idMeal}`)}
          style={{ cursor: "pointer" }}
        >
          <img src={meal.strMealThumb} alt={meal.strMealThumb} />
          <h3>{meal.strMeal}</h3>
        </div>
      ))}
    </div>
  );
};

export default Breakfast;
