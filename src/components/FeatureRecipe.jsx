import { Link } from "react-router-dom";

export default function FeatureRecipe({ recipe }) {
    return (
        <article className="featured">
            <img src={recipe.strMealThumb} alt={recipe.strMeal}/>
            <div>
                <h3>{recipe.strMeal}</h3>
                <p>{recipe.strCategory} . {recipe.strArea}</p>
                <Link to={`/receta/${recipe.idMeal}`}>Get the recipe</Link>
            </div>
        </article>
    )
}