import BackButton from "../components/BackButton"
import RecipeForm from "../components/RecipeForm"
import useLocalStorage from "../hooks/useLocalStorage"
import MyRecipeCard from "../components/MyRecipeCard"
import useFetch from "../hooks/useFetch"
import { ChefHat } from "lucide-react"

export default function MyRecipesPage() {
    const [recipes, setRecipes] = useLocalStorage('myRecipes', [])

    const addRecipe = (recipe) => setRecipes((prev) => [...prev, recipe])
    const deleteRecipe = (id) => {
        if (!window.confirm('Are you sure you want to delete this recipe?')) return
        setRecipes((prev) => prev.filter((r) => id !== r.id))
    }

    const urlCategorias = 'https://www.themealdb.com/api/json/v1/1/categories.php'
    const { data: categoryData} = useFetch(urlCategorias)
    const categoryNames = categoryData?.categories.map((c) => c.strCategory) ?? []


    return (
        <div className="my-recipes-container">
            <BackButton />

            <h1 className="page-title">My recipes</h1>
            <RecipeForm
                categories={categoryNames}
                onAddRecipe={addRecipe}
            />

            {recipes.length === 0 ? (
                <div className="empty-state">
                    <div className="icon" aria-hidden="true"><ChefHat size={48} /></div>
                    <h3>You haven't created any recipes yet</h3>
                    <p>Use the form above to add a new recipe</p>
                </div>
                
            ) : (
                <div >
                    {recipes.map((r) => (
                        <MyRecipeCard key={r.id} recipe={r} onDelete={deleteRecipe}/>
                        
                    ))}
                </div>
            )}
            
        </div>
    )
}