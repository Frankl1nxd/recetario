
import {  Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import CategoryCard from '../components/CategoryCard'
import FeatureRecipe from '../components/FeatureRecipe'
import { Plus } from 'lucide-react'

const urlRandom = 'https://www.themealdb.com/api/json/v1/1/random.php'

export default function LandingPage() {

    const urlCategorias = 'https://www.themealdb.com/api/json/v1/1/categories.php'
    const { data: categoryData, loading: categoryLoading, error: categoryError } = useFetch(urlCategorias)
    const categories = categoryData?.categories ?? []


    const { data: randomData, loading: randomLoading, error: randomError } = useFetch(urlRandom)
    const featured = randomData?.meals?.[0] ?? null


    return (
        <div>
            <div>
                <section className="hero">
                    <div className="hero-content">
                        <h1 className="hero-title">Recipe Book</h1>
                        <p className="hero-subtitle">Find, save, and create your favorite recipes</p>

                    </div>

                    <div className="featured-section">
                        {randomLoading && <p className="featured-status">Looking for a surprise...</p>}
                        {randomError && <p className="featured-status">Error: {randomError}</p>}
                        {!randomLoading && !randomError && featured && <FeatureRecipe recipe={featured} />}
                    </div>
                </section>
            </div>  


            <section>
                <h2 className='categories-title'>Categories</h2>
                {categoryLoading && <p>Loading categories...</p>}
                {categoryError && <p>Error: {categoryError}</p>}
                {!categoryLoading && !categoryError && (
                    <div className="genre-grid">
                        {categories.slice(0, 5).map((c, index) => (
                            <CategoryCard key={c.idCategory} name={c.strCategory} image={c.strCategoryThumb} grande={index === 0} />
                        ))}
                    </div>
                )}
            </section>

            <section className="cta">
                <h2>Have a recipe of your own?</h2>
                <p>Create yours and save it to your profile.</p>
                <Link to="/mis-recetas" className="cta-button">
                    <Plus size={18} aria-hidden="true" />
                    Create recipe
                </Link>
            </section>
        </div>

    )
}