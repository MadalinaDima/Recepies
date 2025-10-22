import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const RecipeCard = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleClick = (category) => {
    navigate(`/${category.toLowerCase()}`);
  };

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then((res) => res.json())
      .then((json) => {
        setData(json.categories);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Eroare la preluarea datelor", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Se încarcă...</p>;

  return (
    <section className="recipes-cat">
      <h2>Categories</h2>
      <div className="card-container">
        {data.map((item) => (
          <div
            className="card"
            key={item.idCategory}
            onClick={() => handleClick(item.strCategory)}
            style={{ cursor: "pointer" }}
          >
            <img src={item.strCategoryThumb} alt={item.strCategory} />
            <h3>{item.strCategory}</h3>
            <p>{item.strCategoryDescription}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecipeCard;
