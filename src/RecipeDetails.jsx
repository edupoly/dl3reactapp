import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function RecipeDetails() {
  var { id } = useParams();
  var [recipe, setRecipe] = useState(null);
  useEffect(() => {
    fetch(`https://dummyjson.com/recipes/${id}`)
      .then((res) => res.json())
      .then((data) => setRecipe({ ...data }));
  }, [id]);
  return (
    <div className="mybox">
      <h1>
        {id} {recipe?.name} RecipeDetails
      </h1>
      <img style={{ width: "100%" }} src={recipe?.image} alt="" />
    </div>
  );
}

export default RecipeDetails;
