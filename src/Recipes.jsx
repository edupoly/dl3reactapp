import { useState, useEffect } from "react";
import { Link, Outlet } from "react-router-dom";
function Recipes() {
  var [allrecipes, setAllRecipes] = useState(null);
  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => setAllRecipes([...data.recipes]));
  }, []);
  return (
    <div className="mybox" style={{ display: "flex" }}>
      <div style={{ width: "50%" }}>
        <h1>Recipes</h1>
        <ul>
          {allrecipes?.map((recipe) => {
            return (
              <li>
                <Link to={`recipeDetails/${recipe.id}`}>{recipe.name}</Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div style={{ width: "50%" }}>
        <Outlet></Outlet>
      </div>
    </div>
  );
}

export default Recipes;
