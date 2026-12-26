import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function FeatureRecipe({ recipe }) {
    return (
        <article 
        className="feature"
        style={{ backgroundImage: `url(${recipe.strMealThumb})` }}
        >
            <div className="featured-overlay" />
            
            <div className="feature-content">
                <h3 className="feature-title">{recipe.strMeal}</h3>
                <p className="feature-info">{recipe.strCategory} . {recipe.strArea}</p>
                <Link to={`/receta/${recipe.idMeal}`} className="feature-btn">
                    Get the recipe
                    <ArrowRight size={16} aria-hidden="true" />
                </Link>
            </div>
        </article>
    )
}