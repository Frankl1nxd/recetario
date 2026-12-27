import { Link } from "react-router-dom"
import BackButton from "../components/BackButton"
import RecipeList from "../components/RecipeList"
import useFavorites from "../hooks/useFavorites"
import { Heart } from "lucide-react"

export default function FavoritesPage() {
    const {favorites} = useFavorites()
    return (
        <div className="favorite-page">
            <BackButton />
            <h1 className="page-title">My favorites</h1>
            
            {favorites.length === 0 ? (

                <div className="empty-state">
                    <div className="icon" aria-hidden="true"><Heart size={48} /></div>
                    <h3>You don't have any favorites yet</h3>
                    <p>Click the heart on any recipe to save it here.</p>
                    <Link to="/" className="btn-primary">Explore recipes</Link>
                </div>

            ): (
                    <RecipeList recetas = { favorites }/>

            )}
            
        </div>
    )
}